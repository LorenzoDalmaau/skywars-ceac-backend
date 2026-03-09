/**
 * Utilidades para hashear y comparar contraseñas con bcrypt
 *
 * PASOS A IMPLEMENTAR:
 * 1. Instalar: npm install bcrypt
 * 2. Usar hashPassword en AuthService.register antes de guardar en BD
 * 3. Usar comparePassword en AuthService.login para validar credenciales
 */

import bcrypt from 'bcrypt';

const SALT_ROUNDS = 10;

/**
 * Hashea una contraseña en texto plano
 * @param {string} plainPassword
 * @returns {Promise<string>} password hash
 */
export async function hashPassword(plainPassword) {
  return bcrypt.hash(plainPassword, SALT_ROUNDS);
}

/**
 * Compara contraseña en texto plano con hash
 * @param {string} plainPassword
 * @param {string} hash
 * @returns {Promise<boolean>}
 */
export async function comparePassword(plainPassword, hash) {
  return bcrypt.compare(plainPassword, hash);
}
