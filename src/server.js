require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const exercisesRouter = require('./routes/exercises');
const routinesRouter = require('./routes/routines');
const sessionsRouter = require('./routes/sessions');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Servir el frontend estatico
app.use(express.static(path.join(__dirname, '..', 'public')));

// Rutas de la API
app.use('/api/exercises', exercisesRouter);
app.use('/api/routines', routinesRouter);
app.use('/api/sessions', sessionsRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Manejo de errores centralizado
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Error interno del servidor' });
});

app.listen(PORT, () => {
  console.log(`Gymtracker corriendo en http://localhost:${PORT}`);
});
