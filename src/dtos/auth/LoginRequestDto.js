/**
 * DTO para validar el body de POST /api/v1/auth/login
 *
 * Campos esperados:
 * - username: string (obligatorio)
 * - password: string (obligatorio)
 *
 * PASOS A IMPLEMENTAR:
 * 1. Validar que username y password existan y sean strings no vacíos
 * 2. Devolver { valid: true } o { valid: false, errors: [...] }
 */

/**
 * Valida el body de login
 * @param {object} body - req.body
 * @returns {{ valid: boolean, errors?: string[] }}
 */
export function validateLoginRequest(body) {
  const errors = [];

  // TODO: Validar username (obligatorio)
  // if (!body.username || typeof body.username !== 'string' || body.username.trim() === '') {
  //   errors.push('username is required');
  // }

  // TODO: Validar password (obligatorio)
  // if (!body.password || typeof body.password !== 'string') {
  //   errors.push('password is required');
  // }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return { valid: true };
}
