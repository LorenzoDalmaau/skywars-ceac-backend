# 📁 src — Código fuente del backend

## Flujo de una petición

```
Request HTTP
    ↓
routes (qué URL y método)
    ↓
middlewares (auth, validación DTO)
    ↓
controllers (recibe request, llama al service)
    ↓
services (lógica de negocio)
    ↓
repositories (acceso a BD)
    ↓
Response HTTP
```

## Carpetas principales

| Carpeta | Responsabilidad |
|---------|-----------------|
| `config/` | Variables de entorno, conexión BD, auth |
| `routes/` | Definición de rutas y mapeo a controllers |
| `controllers/` | Recibe HTTP, llama a services, formatea respuesta |
| `services/` | Lógica de negocio |
| `repositories/` | Acceso a PostgreSQL |
| `dtos/` | Contratos de request/response y validación |
| `middlewares/` | Auth, validación DTO, manejo de errores |
| `utils/` | Logger, UUID, hash, etc. |

## Archivos raíz de src/

| Archivo | Descripción |
|---------|-------------|
| `app.js` | Configura Express (CORS, JSON, rutas, middlewares) |
| `server.js` | Inicia el servidor HTTP |

## Orden recomendado para implementar

1. **Fase 1**: config, database, health endpoint
2. **Fase 2**: Auth (register, login) — UserRepository, PlayerRepository, AuthService, AuthController
3. **Fase 3**: Internal matches — MatchRepository, MatchPlayerRepository, KillRepository, MatchService, InternalController
4. **Fase 4**: Public endpoints — PublicQueryService, PublicController
