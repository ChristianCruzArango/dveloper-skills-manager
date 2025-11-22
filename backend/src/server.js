import express from 'express';
import cors from 'cors';
import skillsRoutes from './routes/skills.routes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

app.use('/api/skills', skillsRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Skills API is running' });
});

app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint no encontrado' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Error interno del servidor' });
});

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════╗
║   Skills API Backend                       ║
║   Server running on port ${PORT}            ║
║   http://localhost:${PORT}/api/skills       ║
║   SQLite database initialized              ║
╚════════════════════════════════════════════╝
  `);
});

export default app;
