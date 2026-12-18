import { Router } from 'express';
import pool from '../config/db.js';

const router = Router();

// GET /api/portfolio — loads profile, hero typing roles, skills, and projects with tags
router.get('/portfolio', async (_req, res, next) => {
  try {
    const [[profile]] = await pool.query('SELECT * FROM profile LIMIT 1');
    const [roles] = await pool.query('SELECT id, role_title FROM hero_roles ORDER BY sort_order ASC');
    const [skills] = await pool.query('SELECT * FROM skills ORDER BY sort_order ASC');
    const [projects] = await pool.query('SELECT * FROM projects ORDER BY sort_order ASC');
    const [tags] = await pool.query('SELECT project_id, tag_name FROM project_tags');

    const enrichedProjects = projects.map((project) => ({
      ...project,
      features: typeof project.features_json === 'string'
        ? JSON.parse(project.features_json)
        : project.features_json,
      tags: tags.filter((t) => t.project_id === project.id).map((t) => t.tag_name),
    }));

    res.json({
      profile,
      heroRoles: roles.map((r) => r.role_title),
      skills,
      projects: enrichedProjects,
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/contact — stores visitor inquiries in MySQL
router.post('/contact', async (req, res, next) => {
  try {
    const { sender_name, sender_email, subject, message } = req.body;

    if (!sender_name?.trim() || !sender_email?.trim() || !message?.trim()) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }

    const [result] = await pool.query(
      'INSERT INTO contact_messages (sender_name, sender_email, subject, message) VALUES (?, ?, ?, ?)',
      [sender_name.trim(), sender_email.trim(), (subject || 'Portfolio Inquiry').trim(), message.trim()]
    );

    res.status(201).json({
      id: result.insertId,
      message: 'Message received! Moses will get back to you shortly.',
    });
  } catch (err) {
    next(err);
  }
});

export default router;