/**
 * Repository de partidas (tabla matches)
 *
 * PASOS A IMPLEMENTAR:
 * 1. findById: SELECT * FROM matches WHERE id = $1
 * 2. create: INSERT INTO matches (id, arena, status, created_at) VALUES (...)
 * 3. updateStatus: UPDATE matches SET status = $1, started_at = $2 WHERE id = $3
 * 4. updateWinner: UPDATE matches SET status = 'FINISHED', winner_player_id = $1, ended_at = $2 WHERE id = $3
 * 5. findAllPaginated: SELECT ... con OFFSET/LIMIT para listado público
 */

import { pool } from '../config/database.js';

export const MatchRepository = {
  async findById(id) {
    // TODO: const result = await pool.query('SELECT * FROM matches WHERE id = $1', [id]);
    // TODO: return result.rows[0] ?? null;
    return null;
  },

  async create({ id, arena, status = 'CREATED' }) {
    // TODO: await pool.query(
    //   'INSERT INTO matches (id, arena, status, created_at) VALUES ($1, $2, $3, NOW())',
    //   [id, arena, status]
    // );
    // TODO: return { id, arena, status };
    return { id, arena, status };
  },

  async updateStatus(id, status, { startedAt = null, endedAt = null } = {}) {
    // TODO: await pool.query(
    //   'UPDATE matches SET status = $1, started_at = COALESCE($2, started_at), ended_at = COALESCE($3, ended_at) WHERE id = $4',
    //   [status, startedAt, endedAt, id]
    // );
  },

  async updateWinner(id, winnerPlayerId, endedAt) {
    // TODO: await pool.query(
    //   "UPDATE matches SET status = 'FINISHED', winner_player_id = $1, ended_at = $2 WHERE id = $3",
    //   [winnerPlayerId, new Date(endedAt).toISOString(), id]
    // );
  },

  async findAllPaginated(page = 1, limit = 10) {
    const offset = (page - 1) * limit;
    // TODO: const [rowsResult, countResult] = await Promise.all([
    //   pool.query('SELECT * FROM matches ORDER BY created_at DESC OFFSET $1 LIMIT $2', [offset, limit]),
    //   pool.query('SELECT COUNT(*) FROM matches'),
    // ]);
    // TODO: return { rows: rowsResult.rows, total: parseInt(countResult.rows[0].count, 10) };
    return { rows: [], total: 0 };
  },
};
