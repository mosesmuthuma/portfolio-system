import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import portfolioRoutes from './routes/portfolioRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'portfolio-api' });
});

app.use('/api', portfolioRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.get("/", (req, res) => {
  res.json({ status: "ok", service: "portfolio-api" });
});
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Portfolio API running on port ${PORT}`);
});