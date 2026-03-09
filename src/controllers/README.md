# 📁 controllers

## ¿Para qué sirve esta carpeta?

Los **controladores** reciben la petición HTTP (request), la transforman en parámetros entendibles, llaman al **Service** correspondiente y formatean la respuesta (response). No contienen lógica de negocio ni acceso directo a la base de datos.

---

## Archivos que debes crear/mantener

| Archivo | Descripción | Métodos a implementar |
|---------|-------------|------------------------|
| `AuthController.js` | Registro y login | `register`, `login` |
| `InternalController.js` | Endpoints internos del plugin | `health`, `createMatch`, `startMatch`, `registerKill`, `finishMatch` |
| `PublicController.js` | Consultas para el frontend | `getRanking`, `getMatches`, `getMatchDetail`, `getPlayerStats`, `getPlayerMatches`, `getDashboardSummary` |
| `HealthController.js` | Health checks | `getStatus` (ya implementado) |

---

## Responsabilidad de cada método

### AuthController
- **register**: Recibe `req.body`, valida DTO, llama a `AuthService.register()`, devuelve `{ userId, playerId }`.
- **login**: Recibe `req.body`, valida DTO, llama a `AuthService.login()`, devuelve `{ userId, playerId }`.

### InternalController
- **health**: Devuelve estado del backend (status, service, version).
- **createMatch**: Recibe payload de creación, llama a `MatchService.createMatch()`.
- **startMatch**: Actualiza estado a STARTED, llama a `MatchService.startMatch()`.
- **registerKill**: Registra kill, llama a `MatchService.registerKill()`.
- **finishMatch**: Marca ganador y finaliza, llama a `MatchService.finishMatch()`.

### PublicController
- **getRanking**: Llama a `PublicQueryService.getRanking()`.
- **getMatches**: Llama a `PublicQueryService.getMatches()` con paginación.
- **getMatchDetail**: Llama a `PublicQueryService.getMatchDetail(matchId)`.
- **getPlayerStats**: Llama a `PublicQueryService.getPlayerStats(playerId)`.
- **getPlayerMatches**: Llama a `PublicQueryService.getPlayerMatches(playerId)`.
- **getDashboardSummary**: Llama a `PublicQueryService.getDashboardSummary()`.

---

## Orden recomendado para implementar

1. `HealthController.js` — ya hecho
2. `AuthController.js` — registro y login
3. `InternalController.js` — matches (create, start, kill, finish)
4. `PublicController.js` — consultas de lectura
