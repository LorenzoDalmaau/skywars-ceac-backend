# 📁 services

## ¿Para qué sirve esta carpeta?

Los **services** contienen la **lógica de negocio**. Reciben datos del controller, orquestan llamadas a los **repositories**, aplican reglas (validaciones, cálculos) y devuelven el resultado. No conocen Express ni HTTP directamente.

---

## Archivos que debes crear/mantener

| Archivo | Descripción | Métodos a implementar |
|---------|-------------|------------------------|
| `AuthService.js` | Registro y autenticación | `register`, `login` |
| `MatchService.js` | Partidas (crear, iniciar, kill, finalizar) | `createMatch`, `startMatch`, `registerKill`, `finishMatch` |
| `PublicQueryService.js` | Consultas de lectura para el frontend | `getRanking`, `getMatches`, `getMatchDetail`, `getPlayerStats`, `getPlayerMatches`, `getDashboardSummary` |
| `HealthService.js` | Estado del servicio | `getStatus` (opcional, puede estar en controller) |

---

## Responsabilidad de cada service

### AuthService
- **register**: Comprobar si el usuario existe, hashear password, crear user + player, devolver IDs.
- **login**: Buscar usuario, comparar password hash, obtener playerId, devolver IDs.

### MatchService
- **createMatch**: Validar que matchId no existe, que los 4 players existen, crear match y match_players.
- **startMatch**: Actualizar estado a STARTED, guardar started_at.
- **registerKill**: Comprobar que killer y victim están en la partida, insertar en kills.
- **finishMatch**: Comprobar que el ganador está en la partida, actualizar match con winner y ended_at.

### PublicQueryService
- **getRanking**: Consultar partidas/kills/match_players para calcular wins, kills, deaths por jugador.
- **getMatches**: Listar partidas con paginación.
- **getMatchDetail**: Partida con jugadores y kills.
- **getPlayerStats**: Estadísticas de un jugador (wins, kills, deaths, winRate, kdRatio).
- **getPlayerMatches**: Historial de partidas de un jugador.
- **getDashboardSummary**: totalMatches, totalPlayers, totalKills, latestMatches.

---

## Orden recomendado para implementar

1. `AuthService.js` — registro y login
2. `MatchService.js` — flujo completo de partidas
3. `PublicQueryService.js` — consultas de lectura (depende de datos ya persistidos)
