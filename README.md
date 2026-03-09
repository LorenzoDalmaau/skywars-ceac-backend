# SkyWars Backend (Node.js + Express)

Backend del modo SkyWars, construido con **Node.js + Express** y base de datos **PostgreSQL**.

La infraestructura está lista para desarrollarse usando Docker. Con un solo comando tendrás la API y la BD levantadas.

---

## Requisitos previos

- **Node.js 20+** (para desarrollo local sin Docker)
- **Docker** y **Docker Compose**

---

## Inicio rápido

### 1. Variables de entorno

```bash
cp .env.example .env
```

Ajusta los valores si lo necesitas. **Importante:** `PLUGIN_INTERNAL_TOKEN` se usa para proteger los endpoints internos del plugin.

### 2. Levantar con Docker

```bash
docker compose up --build
```

- API: `http://localhost:3000`
- PostgreSQL: puerto `5432`

### 3. Probar el health check

```bash
curl http://localhost:3000/api/v1/health
```

---

## Estructura del proyecto (para aprender)

Cada carpeta tiene su propio **README** explicando su función y qué archivos crear.

```
src/
  config/      → Variables de entorno, BD, auth
  routes/      → Definición de rutas y endpoints
  controllers/ → Recibe HTTP, llama a services
  services/    → Lógica de negocio
  repositories/→ Acceso a PostgreSQL
  dtos/        → Validación y formato de datos
  middlewares/ → Auth, validación, errores
  utils/       → Logger, UUID, hash
db/
  init.sql     → Schema inicial de la BD
```

### Orden recomendado para implementar

1. **Fase 1** (ya hecho): config, database, health
2. **Fase 2**: Auth (register, login) — `src/repositories/README.md` → `src/services/README.md` → `src/controllers/README.md`
3. **Fase 3**: Internal matches (create, start, kill, finish)
4. **Fase 4**: Public endpoints (ranking, partidas, stats)

En cada archivo encontrarás comentarios `TODO` con los pasos exactos a implementar.

---

## Endpoints

### Auth (plugin)
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`

### Internal (plugin, Bearer token)
- `POST /api/v1/internal/health`
- `POST /api/v1/internal/matches/create`
- `POST /api/v1/internal/matches/start`
- `POST /api/v1/internal/matches/kill`
- `POST /api/v1/internal/matches/finish`

### Public (frontend)
- `GET /api/v1/public/ranking`
- `GET /api/v1/public/matches`
- `GET /api/v1/public/matches/:matchId`
- `GET /api/v1/public/players/:playerId/stats`
- `GET /api/v1/public/players/:playerId/matches`
- `GET /api/v1/public/dashboard/summary`

---

## Desarrollo local (sin Docker)

```bash
npm install
npm run dev
```

Asegúrate de tener PostgreSQL ejecutándose y las variables `POSTGRES_*` y `POSTGRES_HOST=localhost` en tu `.env`.
