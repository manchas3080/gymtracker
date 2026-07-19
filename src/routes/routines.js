const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { readDB, writeDB } = require('../models/db');

const router = express.Router();

// GET /api/routines - listar rutinas
router.get('/', (req, res) => {
  const db = readDB();
  res.json(db.routines);
});

// GET /api/routines/:id
router.get('/:id', (req, res) => {
  const db = readDB();
  const routine = db.routines.find((r) => r.id === req.params.id);
  if (!routine) return res.status(404).json({ error: 'Rutina no encontrada' });
  res.json(routine);
});

// POST /api/routines - crear rutina
// body: { name: string, exercises: [{ exerciseId, sets, reps, weight }] }
router.post('/', (req, res) => {
  const { name, exercises } = req.body;
  if (!name) return res.status(400).json({ error: 'El campo name es obligatorio' });

  const db = readDB();
  const newRoutine = {
    id: `rt-${uuidv4().slice(0, 8)}`,
    name,
    exercises: exercises || [],
    createdAt: new Date().toISOString(),
  };
  db.routines.push(newRoutine);
  writeDB(db);
  res.status(201).json(newRoutine);
});

// PUT /api/routines/:id - actualizar rutina
router.put('/:id', (req, res) => {
  const db = readDB();
  const idx = db.routines.findIndex((r) => r.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Rutina no encontrada' });

  db.routines[idx] = { ...db.routines[idx], ...req.body, id: db.routines[idx].id };
  writeDB(db);
  res.json(db.routines[idx]);
});

// DELETE /api/routines/:id
router.delete('/:id', (req, res) => {
  const db = readDB();
  const idx = db.routines.findIndex((r) => r.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Rutina no encontrada' });

  const deleted = db.routines.splice(idx, 1);
  writeDB(db);
  res.json(deleted[0]);
});

module.exports = router;
