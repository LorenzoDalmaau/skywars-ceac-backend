# 📁 dtos

## ¿Para qué sirve esta carpeta?

Los **DTOs** (Data Transfer Objects) definen la forma de los datos que entran y salen de la API. Sirven para:

1. **Validar** que el request tiene la estructura esperada.
2. **Documentar** el contrato de la API.
3. **Estandarizar** las respuestas (success, message, data).

---

## Estructura de carpetas

```
dtos/
  auth/         → DTOs de registro y login
  internal/     → DTOs de endpoints internos (matches, health)
  public/       → DTOs de respuestas públicas (ranking, partidas, stats)
  common/       → DTOs compartidos (ApiSuccessResponseDto, ApiErrorResponseDto)
```

---

## Archivos que debes crear/mantener

### auth/


| Archivo                 | Uso                         | Campos                                  |
| ----------------------- | --------------------------- | --------------------------------------- |
| `RegisterRequestDto.js` | Validar POST /auth/register | username, password, minecraftUuid, nick |
| `LoginRequestDto.js`    | Validar POST /auth/login    | username, password                      |
| `AuthResponseDto.js`    | Formato de respuesta auth   | success, me                             |



| Archivo                     | Uso                           | Campos                                             |
| --------------------------- | ----------------------------- | -------------------------------------------------- |
| `CreateMatchRequestDto.js`  | POST /internal/matches/create | matchId, arena, players[], createdAt               |
| `StartMatchRequestDto.js`   | POST /internal/matches/start  | matchId, startedAt                                 |
| `RegisterKillRequestDto.js` | POST /internal/matches/kill   | matchId, killerPlayerId, victimPlayerId, createdAt |
| `FinishMatchRequestDto.js`  | POST /internal/matches/finish | matchId, winnerPlayerId, endedAt                   |
| `HealthResponseDto.js`      | Response de internal/health   | status, service, version                           |


### public/


| Archivo                          | Uso                | Campos                                                              |
| -------------------------------- | ------------------ | ------------------------------------------------------------------- |
| `RankingResponseDto.js`          | Formato de ranking | array de { playerId, username, wins, kills, deaths, matchesPlayed } |
| `MatchListResponseDto.js`        | Lista de partidas  | items[], page, limit, total                                         |
| `MatchDetailResponseDto.js`      | Detalle de partida | matchId, arena, status, players[], kills[]                          |
| `PlayerStatsResponseDto.js`      | Stats de jugador   | playerId, username, wins, kills, deaths, winRate, kdRatio           |
| `DashboardSummaryResponseDto.js` | Resumen dashboard  | totalMatches, totalPlayers, totalKills, latestMatches[]             |


### common/


| Archivo                    | Uso                                                                   |
| -------------------------- | --------------------------------------------------------------------- |
| `ApiSuccessResponseDto.js` | Envolver respuestas exitosas: `{ success: true, message, data }`      |
| `ApiErrorResponseDto.js`   | Envolver errores: `{ success: false, message, errorCode?, details? }` |


---

## Validaciones requeridas (según docs)

- **RegisterRequestDto**: username min 3 max 20, password min 4, minecraftUuid obligatorio, nick min 1 max 32.
- **LoginRequestDto**: username y password obligatorios.
- **CreateMatchRequestDto**: matchId, arena obligatorios; players array de 4 elementos; no playerId repetidos.
- **RegisterKillRequestDto**: killerPlayerId ≠ victimPlayerId.

