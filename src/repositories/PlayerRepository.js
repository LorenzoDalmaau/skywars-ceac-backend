/**
 * Repository de jugadores (tabla players)
 *
 * PASOS A IMPLEMENTAR:
 * 1. findByUserId: SELECT * FROM players WHERE user_id = $1
 * 2. create: INSERT INTO players (id, user_id, nick, ...) VALUES (...)
 * 3. findById: SELECT * FROM players WHERE id = $1
 * 4. findByIds: comprobar que varios ids existen (SELECT * FROM players WHERE id = ANY($1))
 */

import { pool } from '../config/database.js';
import { generateUuid } from '../utils/uuid.js';

export const PlayerRepository = {
  async findByUserId(userId) {
    // TODO: const result = await pool.query('SELECT * FROM players WHERE user_id = $1', [userId]);
    // TODO: return result.rows[0] ?? null;
    return null;
  },

  async create({ userId, nick = null }) {
    const id = generateUuid();
    // TODO: await pool.query(
    //   'INSERT INTO players (id, user_id, nick, created_at, updated_at) VALUES ($1, $2, $3, NOW(), NOW())',
    //   [id, userId, nick]
    // );
    // TODO: return { id, userId, nick };
    return { id, userId, nick };
  },

  async findById(id) {
    // TODO: const result = await pool.query('SELECT * FROM players WHERE id = $1', [id]);
    // TODO: return result.rows[0] ?? null;
    return null;
  },

  async findByIds(ids) {
    if (!ids || ids.length === 0) return [];
    // TODO: const result = await pool.query('SELECT id FROM players WHERE id = ANY($1)', [ids]);
    // TODO: return result.rows;
    return [];
  },
};
