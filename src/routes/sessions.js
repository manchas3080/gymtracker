const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { readDB, writeDB } = require('../models/db');

const router = express.Router();

// GET /api/sessions - listar sesiones (con filtro opcional ?date=YYYY-MM-DD)
router.get('/', (req, res) => {
  const db = readDB();
  let sessions = db.workoutSessions;
  if (req.query.date) {
    sessions = sessions.filter((s) => s.date.startsWith(req.query.date));
  }
  res.json(sessions);
});

// GET /api/sessions/:id
router.get('/:id', (req, res) => {
  const db = readDB();
  const session = db.workoutSessions.find((s) => s.id === req.params.id);
  if (!session) return res.status(404).json({ error: 'Sesion no encontrada' });
  res.json(session);
});

// POST /api/sessions - registrar sesion de entrenamiento
// body: { routineId?, date, exercises: [{ exerciseId, sets: [{ reps, weight }] }], notes? }
router.post('/', (req, res) => {
  const { routineId, date, exercises, notes } = req.body;
  if (!date || !exercises) {
    return res.status(400).json({ error: 'Los campos date y exercises son obligatorios' });
  }

  const db = readDB();
  const newSession = {
    id: `ws-${uuidv4().slice(0, 8)}`,
    routineId: routineId || null,
    date,
    exercises,
    notes: notes || '',
    createdAt: new Date().toISOString(),
  };
  db.workoutSessions.push(newSession);
  writeDB(db);
  res.status(201).json(newSession);
});

// DELETE /api/sessions/:id
router.delete('/:id', (req, res) => {
  const db = readDB();
  const idx = db.workoutSessions.findIndex((s) => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Sesion no encontrada' });

  const deleted = db.workoutSessions.splice(idx, 1);
  writeDB(db);
  res.json(deleted[0]);
});

// GET /api/sessions/stats/progress?exerciseId=ex-001
// Devuelve el progreso de peso maximo por sesion para un ejercicio
router.get('/stats/progress', (req, res) => {
  const { exerciseId } = req.query;
  if (!exerciseId) return res.status(400).json({ error: 'exerciseId es obligatorio' });

  const db = readDB();
  const progress = db.workoutSessions
    .filter((s) => s.exercises.some((e) => e.exerciseId === exerciseId))
    .map((s) => {
      const entry = s.exercises.find((e) => e.exerciseId === exerciseId);
      const maxWeight = Math.max(...entry.sets.map((set) => set.weight || 0));
      return { date: s.date, maxWeight };
    })
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  res.json(progress);
});

module.exports = router;
