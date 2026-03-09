/**
 * Repository de match_players (jugadores por partida)
 *
 * PASOS A IMPLEMENTAR:
 * 1. createMany: INSERT múltiples filas (match_id, player_id) para una partida
 * 2. findByMatchId: SELECT * FROM match_players WHERE match_id = $1 (con JOIN a players para username)
 * 3. arePlayersInMatch: comprobar que una lista de playerIds están en la partida
 */

import { pool } from '../config/database.js';
import { generateUuid } from '../utils/uuid.js';

export const MatchPlayerRepository = {
  async createMany(matchId, playerIds) {
    // TODO: para cada playerId: INSERT INTO match_players (id, match_id, player_id, created_at) VALUES (...)
    // Ejemplo con un loop: for (const playerId of playerIds) { await pool.query('INSERT ...', [generateUuid(), matchId, playerId]); }
  },

  async findByMatchId(matchId) {
    // TODO: SELECT mp.player_id, p.nick, u.username FROM match_players mp JOIN players p ON mp.player_id = p.id JOIN users u ON p.user_id = u.id WHERE mp.match_id = $1
    return [];
  },

  async arePlayersInMatch(matchId, playerIds) {
    if (!playerIds || playerIds.length === 0) return false;
    // TODO: const result = await pool.query(
    //   'SELECT COUNT(*) FROM match_players WHERE match_id = $1 AND player_id = ANY($2)',
    //   [matchId, playerIds]
    // );
    // TODO: return parseInt(result.rows[0].count, 10) === playerIds.length;
    return false;
  },
};
