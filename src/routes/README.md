# 📁 routes

## ¿Para qué sirve esta carpeta?

Las **rutas** definen qué URL y método HTTP se mapean a qué controlador. No contienen lógica de negocio: solo reciben la petición, la pasan al controlador y devuelven la respuesta.

---

## Archivos que debes crear/mantener

| Archivo | Descripción | Endpoints que gestiona |
|---------|-------------|------------------------|
| `index.js` | Punto de entrada de `/api/v1` | Agrupa todas las rutas bajo `/api/v1` |
| `auth.routes.js` | Rutas de autenticación | `POST /auth/register`, `POST /auth/login` |
| `internal.routes.js` | Rutas internas del plugin | `POST /internal/health`, `POST /internal/matches/*` |
| `public.routes.js` | Rutas públicas del frontend | `GET /public/ranking`, `GET /public/matches`, etc. |
| `health.routes.js` | Health check público | `GET /health` (opcional, para probes) |

---

## Mapa de endpoints

### Auth (plugin, sin token)
- `POST /api/v1/auth/register` → AuthController.register
- `POST /api/v1/auth/login` → AuthController.login

### Internal (plugin, requiere Bearer token)
- `POST /api/v1/internal/health` → InternalController.health
- `POST /api/v1/internal/matches/create` → InternalController.createMatch
- `POST /api/v1/internal/matches/start` → InternalController.startMatch
- `POST /api/v1/internal/matches/kill` → InternalController.registerKill
- `POST /api/v1/internal/matches/finish` → InternalController.finishMatch

### Public (frontend, sin auth)
- `GET /api/v1/public/ranking` → PublicController.getRanking
- `GET /api/v1/public/matches` → PublicController.getMatches
- `GET /api/v1/public/matches/:matchId` → PublicController.getMatchDetail
- `GET /api/v1/public/players/:playerId/stats` → PublicController.getPlayerStats
- `GET /api/v1/public/players/:playerId/matches` → PublicController.getPlayerMatches
- `GET /api/v1/public/dashboard/summary` → PublicController.getDashboardSummary

---

## Orden recomendado para implementar

1. `index.js` — ya existente, ir enlazando rutas
2. `auth.routes.js` — registro y login
3. `internal.routes.js` — health + matches (con middleware de auth)
4. `public.routes.js` — ranking, partidas, estadísticas
