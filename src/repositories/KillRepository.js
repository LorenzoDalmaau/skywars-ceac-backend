/**
 * Repository de kills
 *
 * PASOS A IMPLEMENTAR:
 * 1. create: INSERT INTO kills (id, match_id, killer_player_id, victim_player_id, created_at) VALUES (...)
 * 2. findByMatchId: SELECT * FROM kills WHERE match_id = $1 (con JOIN para usernames)
 */

import { pool } from '../config/database.js';
import { generateUuid } from '../utils/uuid.js';

export const KillRepository = {
  async create({ matchId, killerPlayerId, victimPlayerId, createdAt }) {
    const id = generateUuid();
    // TODO: await pool.query(
    //   'INSERT INTO kills (id, match_id, killer_player_id, victim_player_id, created_at) VALUES ($1, $2, $3, $4, $5)',
    //   [id, matchId, killerPlayerId, victimPlayerId, createdAt ? new Date(createdAt).toISOString() : new Date().toISOString()]
    // );
    return { id };
  },

  async findByMatchId(matchId) {
    // TODO: SELECT k.*, killer.nick as killer_nick, victim.nick as victim_nick, u1.username as killer_username, u2.username as victim_username
    //       FROM kills k JOIN players killer ON k.killer_player_id = killer.id JOIN users u1 ON killer.user_id = u1.id
    //       JOIN players victim ON k.victim_player_id = victim.id JOIN users u2 ON victim.user_id = u2.id
    //       WHERE k.match_id = $1
    return [];
  },
};
