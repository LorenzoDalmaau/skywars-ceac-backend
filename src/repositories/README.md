# 📁 repositories

## ¿Para qué sirve esta carpeta?

Los **repositories** son la única capa que habla directamente con la base de datos. Reciben parámetros, ejecutan consultas SQL (SELECT, INSERT, UPDATE, DELETE) y devuelven resultados. No contienen lógica de negocio.

---

## Archivos que debes crear/mantener

| Archivo | Tabla(s) que usa | Métodos a implementar |
|---------|------------------|------------------------|
| `UserRepository.js` | `users` | `findByUsername`, `create`, `findById` |
| `PlayerRepository.js` | `players` | `findByUserId`, `create`, `findById`, `findByIds` |
| `MatchRepository.js` | `matches` | `findById`, `create`, `updateStatus`, `updateWinner`, `findAllPaginated` |
| `MatchPlayerRepository.js` | `match_players` | `createMany`, `findByMatchId`, `arePlayersInMatch` |
| `KillRepository.js` | `kills` | `create`, `findByMatchId` |
| `StatsRepository.js` | (opcional) varias tablas | Consultas agregadas para ranking y estadísticas |

---

## Responsabilidad de cada repository

### UserRepository
- **findByUsername(username)**: `SELECT * FROM users WHERE username = $1`
- **create({ id, username, passwordHash })**: `INSERT INTO users (...) VALUES (...)`
- **findById(id)**: `SELECT * FROM users WHERE id = $1`

### PlayerRepository
- **findByUserId(userId)**: `SELECT * FROM players WHERE user_id = $1`
- **create({ id, userId })**: `INSERT INTO players (...) VALUES (...)`
- **findById(id)**: `SELECT * FROM players WHERE id = $1`
- **findByIds(ids)**: Comprobar que existen varios players

### MatchRepository
- **findById(id)**: `SELECT * FROM matches WHERE id = $1`
- **create({ id, arena, status })**: `INSERT INTO matches (...) VALUES (...)`
- **updateStatus(id, status, startedAt/endedAt)**: `UPDATE matches SET ...`
- **updateWinner(id, winnerPlayerId, endedAt)**: `UPDATE matches SET winner_player_id, ended_at, status`
- **findAllPaginated(page, limit)**: Lista paginada de partidas

### MatchPlayerRepository
- **createMany(matchId, playerIds)**: Inserta relaciones match_id + player_id
- **findByMatchId(matchId)**: Jugadores de una partida
- **arePlayersInMatch(matchId, playerIds)**: Comprobar que varios players están en la partida

### KillRepository
- **create({ id, matchId, killerPlayerId, victimPlayerId, createdAt })**: `INSERT INTO kills`
- **findByMatchId(matchId)**: Todas las kills de una partida

---

## Orden recomendado para implementar

1. `UserRepository.js` — base para AuthService
2. `PlayerRepository.js` — base para AuthService y MatchService
3. `MatchRepository.js` — base para MatchService
4. `MatchPlayerRepository.js` — para crear partidas y validar kills
5. `KillRepository.js` — para registrar kills
6. Si usas tabla materializada: `StatsRepository.js`
