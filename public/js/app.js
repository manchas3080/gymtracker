const API = '/api';

const exerciseSelect = document.getElementById('session-exercise');
const sessionsList = document.getElementById('sessions-list');
const exercisesList = document.getElementById('exercises-list');
const sessionForm = document.getElementById('session-form');
const exerciseForm = document.getElementById('exercise-form');

// ----- Ejercicios -----
async function loadExercises() {
  const res = await fetch(`${API}/exercises`);
  const exercises = await res.json();

  exerciseSelect.innerHTML = exercises
    .map((e) => `<option value="${e.id}">${e.name} (${e.muscleGroup})</option>`)
    .join('');

  exercisesList.innerHTML = exercises.length
    ? exercises
        .map(
          (e) => `
      <div class="exercise-item" data-id="${e.id}">
        <div>
          <strong>${e.name}</strong>
          <div class="meta">${e.muscleGroup}</div>
        </div>
        <button class="delete-btn" onclick="deleteExercise('${e.id}')">Eliminar</button>
      </div>`
        )
        .join('')
    : '<p class="empty-state">Aun no hay ejercicios registrados.</p>';
}

async function deleteExercise(id) {
  await fetch(`${API}/exercises/${id}`, { method: 'DELETE' });
  loadExercises();
}

exerciseForm.addEventListener('submit', async (evt) => {
  evt.preventDefault();
  const name = document.getElementById('exercise-name').value.trim();
  const muscleGroup = document.getElementById('exercise-muscle').value.trim();

  await fetch(`${API}/exercises`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, muscleGroup }),
  });

  exerciseForm.reset();
  loadExercises();
});

// ----- Sesiones -----
function exerciseName(id, exercises) {
  const ex = exercises.find((e) => e.id === id);
  return ex ? ex.name : id;
}

async function loadSessions() {
  const [sessionsRes, exercisesRes] = await Promise.all([
    fetch(`${API}/sessions`),
    fetch(`${API}/exercises`),
  ]);
  const sessions = await sessionsRes.json();
  const exercises = await exercisesRes.json();

  const sorted = [...sessions].sort((a, b) => new Date(b.date) - new Date(a.date));

  sessionsList.innerHTML = sorted.length
    ? sorted
        .map((s) => {
          const exSummary = s.exercises
            .map((e) => {
              const setsText = e.sets.map((st) => `${st.reps}x${st.weight}kg`).join(', ');
              return `${exerciseName(e.exerciseId, exercises)}: ${setsText}`;
            })
            .join(' | ');
          return `
        <div class="session-item" data-id="${s.id}">
          <div>
            <strong>${s.date}</strong>
            <div class="meta">${exSummary}</div>
            ${s.notes ? `<div class="meta">Notas: ${s.notes}</div>` : ''}
          </div>
          <button class="delete-btn" onclick="deleteSession('${s.id}')">Eliminar</button>
        </div>`;
        })
        .join('')
    : '<p class="empty-state">Aun no hay entrenamientos registrados.</p>';
}

async function deleteSession(id) {
  await fetch(`${API}/sessions/${id}`, { method: 'DELETE' });
  loadSessions();
}

sessionForm.addEventListener('submit', async (evt) => {
  evt.preventDefault();

  const date = document.getElementById('session-date').value;
  const exerciseId = document.getElementById('session-exercise').value;
  const sets = Number(document.getElementById('sets').value);
  const reps = Number(document.getElementById('reps').value);
  const weight = Number(document.getElementById('weight').value);
  const notes = document.getElementById('session-notes').value.trim();

  const setsArray = Array.from({ length: sets }, () => ({ reps, weight }));

  await fetch(`${API}/sessions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      date,
      exercises: [{ exerciseId, sets: setsArray }],
      notes,
    }),
  });

  sessionForm.reset();
  document.getElementById('session-date').valueAsDate = new Date();
  loadSessions();
});

// ----- Init -----
async function init() {
  document.getElementById('session-date').valueAsDate = new Date();
  await loadExercises();
  await loadSessions();
}

init();
