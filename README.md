# 🏋️ GymTracker

Aplicación web para registrar y hacer seguimiento de rutinas de entrenamiento, ejercicios y progreso en el gimnasio.

## Características

- Registro de ejercicios por grupo muscular.
- Creación de rutinas personalizadas.
- Registro de sesiones de entrenamiento (series, repeticiones, peso).
- Historial de entrenamientos con fecha y notas.
- Endpoint de progreso por ejercicio (peso máximo levantado a lo largo del tiempo).
- Frontend simple incluido (HTML/CSS/JS) para usar sin configuración adicional.

## Tecnologías

- Node.js + Express
- Persistencia en archivo JSON (sin necesidad de base de datos externa)
- HTML/CSS/JavaScript vanilla en el frontend

## Instalación

```bash
git clone https://github.com/manchas3080/gymtracker.git
cd gymtracker
npm install
cp .env.example .env
npm start
```

La aplicación quedará disponible en `http://localhost:3000`.

Para desarrollo con recarga automática:

```bash
npm run dev
```

## Estructura del proyecto

```
gymtracker/
├── public/               # Frontend (HTML, CSS, JS)
│   ├── css/style.css
│   ├── js/app.js
│   └── index.html
├── src/
│   ├── data/db.json      # "Base de datos" en JSON
│   ├── models/db.js      # Capa de acceso a datos
│   ├── routes/           # Endpoints de la API
│   │   ├── exercises.js
│   │   ├── routines.js
│   │   └── sessions.js
│   └── server.js         # Punto de entrada del servidor
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## API

### Ejercicios (`/api/exercises`)
| Método | Endpoint              | Descripción              |
|--------|------------------------|---------------------------|
| GET    | `/api/exercises`       | Lista todos los ejercicios |
| GET    | `/api/exercises/:id`   | Obtiene un ejercicio       |
| POST   | `/api/exercises`       | Crea un ejercicio          |
| PUT    | `/api/exercises/:id`   | Actualiza un ejercicio     |
| DELETE | `/api/exercises/:id`   | Elimina un ejercicio       |

### Rutinas (`/api/routines`)
| Método | Endpoint             | Descripción           |
|--------|-----------------------|------------------------|
| GET    | `/api/routines`       | Lista todas las rutinas |
| GET    | `/api/routines/:id`   | Obtiene una rutina      |
| POST   | `/api/routines`       | Crea una rutina         |
| PUT    | `/api/routines/:id`   | Actualiza una rutina    |
| DELETE | `/api/routines/:id`   | Elimina una rutina      |

### Sesiones de entrenamiento (`/api/sessions`)
| Método | Endpoint                          | Descripción                                  |
|--------|-------------------------------------|-----------------------------------------------|
| GET    | `/api/sessions`                    | Lista sesiones (filtro opcional `?date=`)     |
| GET    | `/api/sessions/:id`                | Obtiene una sesión                            |
| POST   | `/api/sessions`                    | Registra una sesión de entrenamiento          |
| DELETE | `/api/sessions/:id`                | Elimina una sesión                            |
| GET    | `/api/sessions/stats/progress`     | Progreso de peso máximo por ejercicio (`?exerciseId=`) |

## Roadmap sugerido

- [ ] Migrar persistencia de JSON a SQLite o PostgreSQL cuando el volumen de datos crezca.
- [ ] Autenticación de usuarios (multi-usuario).
- [ ] Gráficas de progreso en el frontend (Chart.js).
- [ ] App móvil o PWA.

## Licencia

MIT
