import express from 'express';
import db from '../database/db.js';

const router = express.Router();

// GET /api/skills - Obtener todas las skills
router.get('/', (req, res) => {
  try {
    const skills = db.prepare('SELECT * FROM skills ORDER BY createdAt DESC').all();
    res.json(skills);
  } catch (error) {
    console.error('Error al obtener skills:', error);
    res.status(500).json({ message: 'Error al obtener las skills' });
  }
});

// GET /api/skills/:id - Obtener una skill por ID
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const skill = db.prepare('SELECT * FROM skills WHERE id = ?').get(id);

    if (!skill) {
      return res.status(404).json({ message: 'Skill no encontrada' });
    }

    res.json(skill);
  } catch (error) {
    console.error('Error al obtener skill:', error);
    res.status(500).json({ message: 'Error al obtener la skill' });
  }
});

// POST /api/skills - Crear una nueva skill
router.post('/', (req, res) => {
  try {
    const { name, category, level, yearsOfExperience, description } = req.body;

    // Validaciones
    if (!name || !category || !level || yearsOfExperience === undefined) {
      return res.status(400).json({
        message: 'Los campos name, category, level y yearsOfExperience son requeridos'
      });
    }

    const insert = db.prepare(`
      INSERT INTO skills (name, category, level, yearsOfExperience, description, isActive)
      VALUES (?, ?, ?, ?, ?, 1)
    `);

    const result = insert.run(name, category, level, yearsOfExperience, description || null);

    const newSkill = db.prepare('SELECT * FROM skills WHERE id = ?').get(result.lastInsertRowid);

    res.status(201).json(newSkill);
  } catch (error) {
    console.error('Error al crear skill:', error);
    res.status(500).json({ message: 'Error al crear la skill' });
  }
});

// PATCH /api/skills/:id - Actualizar una skill
router.patch('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, level, yearsOfExperience, description } = req.body;

    // Verificar que existe
    const existing = db.prepare('SELECT * FROM skills WHERE id = ?').get(id);
    if (!existing) {
      return res.status(404).json({ message: 'Skill no encontrada' });
    }

    const update = db.prepare(`
      UPDATE skills
      SET name = ?, category = ?, level = ?, yearsOfExperience = ?,
          description = ?, updatedAt = datetime('now')
      WHERE id = ?
    `);

    update.run(name, category, level, yearsOfExperience, description || null, id);

    const updatedSkill = db.prepare('SELECT * FROM skills WHERE id = ?').get(id);

    res.json(updatedSkill);
  } catch (error) {
    console.error('Error al actualizar skill:', error);
    res.status(500).json({ message: 'Error al actualizar la skill' });
  }
});

// DELETE /api/skills/:id - Eliminar una skill
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;

    // Verificar que existe
    const existing = db.prepare('SELECT * FROM skills WHERE id = ?').get(id);
    if (!existing) {
      return res.status(404).json({ message: 'Skill no encontrada' });
    }

    const deleteStmt = db.prepare('DELETE FROM skills WHERE id = ?');
    deleteStmt.run(id);

    res.json({ message: 'Skill eliminada correctamente' });
  } catch (error) {
    console.error('Error al eliminar skill:', error);
    res.status(500).json({ message: 'Error al eliminar la skill' });
  }
});

export default router;
