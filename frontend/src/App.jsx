import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Download,
  Github,
  Mail,
  MessageCircle,
  ExternalLink,
  GraduationCap,
  Briefcase,
  Code2,
  Wrench,
  Send,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import Navbar from './components/Navbar';
import TypewriterRole from './components/TypewriterRole';
import ProjectModal from './components/ProjectModal';
import { FALLBACK_PORTFOLIO } from './data/fallbackData';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function App() {
  const [data, setData] = useState(FALLBACK_PORTFOLIO);
  const [skillTab, setSkillTab] = useState('tech_stack');
  const [selectedSkill, setSelectedSkill] = useState(FALLBACK_PORTFOLIO.skills[0]);
  const [activeTag, setActiveTag] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const [form, setForm] = useState({ sender_name: '', sender_email: '', subject: '', message: '' });
  const [submitState, setSubmitState] = useState({ loading: false, status: null, text: '' });

  useEffect(() => {
    fetch(`${API_BASE}/portfolio`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((payload) => {
        if (payload?.profile) {
          setData(payload);
          if (payload.skills?.length) setSelectedSkill(payload.skills[0]);
        }
      })
      .catch(() => {
        // Fallback data remains active when offline
      });
  }, []);

  const filteredSkills = useMemo(
    () => data.skills.filter((s) => s.category === skillTab),
    [data.skills, skillTab]
  );

  const allTags = useMemo(() => {
    const set = new Set(['All']);
    data.projects.forEach((p) => p.tags?.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [data.projects]);

  const visibleProjects = useMemo(() => {
    if (activeTag === 'All') return data.projects;
    return data.projects.filter((p) => p.tags?.includes(activeTag));
  }, [data.projects, activeTag]);

  const handleTabChange = (tab) => {
    setSkillTab(tab);
    const first = data.skills.find((s) => s.category === tab);
    if (first) setSelectedSkill(first);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSubmitState({ loading: true, status: null, text: '' });
    try {
      const res = await fetch(`${API_BASE}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to send message');
      setSubmitState({ loading: false, status: 'success', text: json.message });
      setForm({ sender_name: '', sender_email: '', subject: '', message: '' });
    } catch (err) {
      setSubmitState({
        loading: false,
        status: 'error',
        text: err.message || 'Backend unreachable—feel free to message via Email or WhatsApp!',
      });
    }
  };

  const { profile } = data;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Navbar />

      {/* 1. HOME / HERO */}
      <section id="home" className="relative overflow-hidden py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-3.5 py-1 text-xs font-semibold text-cyan-700">
              <MapPin className="h-3.5 w-3.5" />
              {profile.location}
            </span>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Hi, I&apos;m <span className="text-cyan-600">{profile.full_name}</span>
            </h1>

            <div className="mt-3 text-xl text-slate-700 sm:text-2xl">
              I am a <TypewriterRole roles={data.heroRoles} />
            </div>

            <p className="mt-5 max-w-xl leading-relaxed text-slate-600">{profile.tagline}</p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={profile.cv_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-cyan-600/20 transition hover:-translate-y-0.5 hover:bg-cyan-700"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-cyan-500 hover:text-cyan-600"
              >
                Explore Projects
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
            className="flex justify-center"
          >
            <div className="animate-blob relative h-72 w-72 overflow-hidden border-4 border-cyan-500 bg-gradient-to-br from-cyan-100 to-white shadow-xl sm:h-84 sm:w-84">
              <img
                src={profile.avatar_path}
                alt={profile.full_name}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT */}
      <section id="about" className="border-y border-slate-200/70 bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <span className="text-xs font-bold tracking-wider text-cyan-600 uppercase">About Me</span>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Education &amp; Engineering Background</h2>
            <p className="mt-4 leading-relaxed text-slate-600">{profile.bio}</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">
                <GraduationCap className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">BSc. in Computer Science</h3>
              <p className="text-sm font-medium text-cyan-700">The Presbyterian University of East Africa • 2022 – 2026</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Focused on Data Structures &amp; Algorithms, Database Management Systems, Software Engineering, Operating Systems, Computer Networks, and Full-Stack Web Architecture.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">
                <Briefcase className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">Software &amp; Web Development Attachment</h3>
              <p className="text-sm font-medium text-cyan-700">Serenly Digital Marketing Agency • Kikuyu, Kenya</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Built and maintained responsive web interfaces, integrated RESTful APIs, and collaborated on production digital solutions and deployment workflows.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. SKILLS */}
      <section id="skills" className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-wider text-cyan-600 uppercase">Technical Stack</span>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">Skills &amp; Developer Tools</h2>
            </div>

            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-2xs">
              <button
                onClick={() => handleTabChange('tech_stack')}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  skillTab === 'tech_stack' ? 'bg-cyan-600 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Code2 className="h-4 w-4" />
                Tech Stack
              </button>
              <button
                onClick={() => handleTabChange('tools')}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  skillTab === 'tools' ? 'bg-cyan-600 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Wrench className="h-4 w-4" />
                Tools &amp; DevOps
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-2">
              {filteredSkills.map((skill) => {
                const active = selectedSkill?.id === skill.id;
                return (
                  <motion.button
                    key={skill.id}
                    layout
                    onClick={() => setSelectedSkill(skill)}
                    className={`flex items-center justify-between rounded-xl border p-4 text-left transition ${
                      active
                        ? 'border-cyan-500 bg-cyan-50/70 shadow-sm'
                        : 'border-slate-200 bg-white hover:border-cyan-300'
                    }`}
                  >
                    <span className="font-semibold text-slate-900">{skill.name}</span>
                    <span className="rounded-md bg-white px-2.5 py-0.5 text-xs font-medium text-cyan-700 shadow-2xs">
                      {skill.proficiency}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {selectedSkill && (
              <motion.div
                key={selectedSkill.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col justify-between rounded-2xl border border-cyan-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">
                    {selectedSkill.proficiency}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-slate-900">{selectedSkill.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{selectedSkill.description}</p>
                </div>
                <p className="mt-6 text-xs text-slate-400">Click any skill card to inspect how I apply it.</p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* 4. PROJECTS */}
      <section id="projects" className="border-y border-slate-200/70 bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div>
            <span className="text-xs font-bold tracking-wider text-cyan-600 uppercase">Portfolio</span>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Featured Systems &amp; Projects</h2>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  activeTag === tag
                    ? 'bg-cyan-600 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-400'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/50 shadow-2xs transition hover:shadow-lg"
              >
                <img
                  src={project.image_path}
                  alt={project.title}
                  className="h-48 w-full object-cover"
                />

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold text-slate-900">{project.title}</h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {project.short_summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags?.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-cyan-50 px-2.5 py-0.5 text-xs font-medium text-cyan-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4">
                    <button
                      onClick={() => setActiveProject(project)}
                      className="text-sm font-semibold text-cyan-600 transition hover:text-cyan-700"
                    >
                      View Case Study →
                    </button>

                    <div className="flex items-center gap-3">
                      {project.github_url && (
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="GitHub Repository"
                          className="text-slate-600 transition hover:text-slate-900"
                        >
                          <Github className="h-5 w-5" />
                        </a>
                      )}
                      {project.live_demo_url && (
                        <a
                          href={project.live_demo_url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Live Demo"
                          className="text-cyan-600 transition hover:text-cyan-700"
                        >
                          <ExternalLink className="h-5 w-5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CONTACT */}
      <section id="contact" className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-wider text-cyan-600 uppercase">Get In Touch</span>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Let&apos;s Build Something Together</h2>
            <p className="mt-3 text-slate-600">
              Reach out directly via Email, WhatsApp, or GitHub—or send a message straight into my MySQL inbox below.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-5">
            <div className="flex flex-col gap-4 lg:col-span-2">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=mosesmuthuma9@gmail.com&su=Portfolio%20Inquiry"
  target="_blank"
  rel="noreferrer"
  className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
                  <Mail className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase">Email</p>
                  <p className="font-semibold text-slate-900">{profile.email}</p>
                </div>
              </a>

              <a
                href={`https://wa.me/${profile.whatsapp_number}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-500"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <MessageCircle className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase">WhatsApp</p>
                  <p className="font-semibold text-slate-900">0793060334</p>
                </div>
              </a>

              <a
                href={profile.github_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-slate-900"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-900">
                  <Github className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase">GitHub</p>
                  <p className="font-semibold text-slate-900">@mosesmuthuma</p>
                </div>
              </a>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8 lg:col-span-3"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-slate-600 uppercase">Your Name</label>
                  <input
                    type="text"
                    required
                    value={form.sender_name}
                    onChange={(e) => setForm({ ...form, sender_name: e.target.value })}
                    placeholder=""
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-cyan-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 uppercase">Your Email</label>
                  <input
                    type="email"
                    required
                    value={form.sender_email}
                    onChange={(e) => setForm({ ...form, sender_email: e.target.value })}
                    placeholder=""
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-cyan-500 focus:bg-white"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="text-xs font-semibold text-slate-600 uppercase">Subject</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Project Opportunity / Collaboration"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>

              <div className="mt-4">
                <label className="text-xs font-semibold text-slate-600 uppercase">Message</label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project or role..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>

              {submitState.status && (
                <div
                  className={`mt-4 flex items-center gap-2 rounded-xl px-4 py-3 text-sm ${
                    submitState.status === 'success'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-800'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{submitState.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitState.loading}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {submitState.loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {profile.full_name}. Built with React, Node.js, MySQL &amp; Docker.
      </footer>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
}