/**
 * Repository de usuarios (tabla users)
 *
 * Responsabilidad: ejecutar consultas SQL contra la tabla users.
 * No contiene lógica de negocio.
 *
 * PASOS A IMPLEMENTAR:
 * 1. findByUsername: SELECT * FROM users WHERE username = $1
 * 2. create: INSERT INTO users (id, username, password_hash, ...) VALUES (...)
 * 3. findById: SELECT * FROM users WHERE id = $1
 */

import { pool } from '../config/database.js';
import { generateUuid } from '../utils/uuid.js';

export const UserRepository = {
  async findByUsername(username) {
    // TODO: const result = await pool.query('SELECT * FROM users WHERE username = $1', [username]);
    // TODO: return result.rows[0] ?? null;
    return null;
  },

  async create({ username, passwordHash }) {
    const id = generateUuid();
    // TODO: await pool.query(
    //   'INSERT INTO users (id, username, password_hash, created_at, updated_at) VALUES ($1, $2, $3, NOW(), NOW())',
    //   [id, username, passwordHash]
    // );
    // TODO: return { id, username };
    return { id, username };
  },

  async findById(id) {
    // TODO: const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    // TODO: return result.rows[0] ?? null;
    return null;
  },
};
