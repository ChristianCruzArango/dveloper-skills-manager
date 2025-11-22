import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const db = new Database(join(__dirname, 'skills.db'));

db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    level TEXT NOT NULL,
    yearsOfExperience INTEGER NOT NULL DEFAULT 0,
    description TEXT,
    isActive BOOLEAN NOT NULL DEFAULT 1,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

const count = db.prepare('SELECT COUNT(*) as count FROM skills').get();
if (count.count === 0) {
  const insert = db.prepare(`
    INSERT INTO skills (name, category, level, yearsOfExperience, description, isActive)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  const initialSkills = [
    ['Angular', 'frontend', 'advanced', 5, 'Framework frontend para aplicaciones web', 1],
    ['TypeScript', 'frontend', 'expert', 6, 'Superset de JavaScript con tipado estático', 1],
    ['Node.js', 'backend', 'advanced', 4, 'Entorno de ejecución de JavaScript en el servidor', 1],
    ['PostgreSQL', 'database', 'intermediate', 3, 'Sistema de gestión de bases de datos relacional', 1],
  ];

  const insertMany = db.transaction((skills) => {
    for (const skill of skills) {
      insert.run(...skill);
    }
  });

  insertMany(initialSkills);
  console.log('Datos iniciales insertados en la base de datos');
}

export default db;
