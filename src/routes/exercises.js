const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { readDB, writeDB } = require('../models/db');

const router = express.Router();

// GET /api/exercises - listar todos los ejercicios
router.get('/', (req, res) => {
  const db = readDB();
  res.json(db.exercises);
});

// GET /api/exercises/:id - obtener un ejercicio por id
router.get('/:id', (req, res) => {
  const db = readDB();
  const exercise = db.exercises.find((e) => e.id === req.params.id);
  if (!exercise) return res.status(404).json({ error: 'Ejercicio no encontrado' });
  res.json(exercise);
});

// POST /api/exercises - crear ejercicio
router.post('/', (req, res) => {
  const { name, muscleGroup } = req.body;
  if (!name) return res.status(400).json({ error: 'El campo name es obligatorio' });

  const db = readDB();
  const newExercise = {
    id: `ex-${uuidv4().slice(0, 8)}`,
    name,
    muscleGroup: muscleGroup || 'General',
    createdAt: new Date().toISOString(),
  };
  db.exercises.push(newExercise);
  writeDB(db);
  res.status(201).json(newExercise);
});

// PUT /api/exercises/:id - actualizar ejercicio
router.put('/:id', (req, res) => {
  const db = readDB();
  const idx = db.exercises.findIndex((e) => e.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Ejercicio no encontrado' });

  db.exercises[idx] = { ...db.exercises[idx], ...req.body, id: db.exercises[idx].id };
  writeDB(db);
  res.json(db.exercises[idx]);
});

// DELETE /api/exercises/:id - eliminar ejercicio
router.delete('/:id', (req, res) => {
  const db = readDB();
  const idx = db.exercises.findIndex((e) => e.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Ejercicio no encontrado' });

  const deleted = db.exercises.splice(idx, 1);
  writeDB(db);
  res.json(deleted[0]);
});

module.exports = router;
