/**
 * DTO para validar el body de POST /api/v1/auth/register
 *
 * Campos esperados:
 * - username: string, min 3, max 20
 * - password: string, min 4
 * - minecraftUuid: string (obligatorio)
 * - nick: string, min 1, max 32
 *
 * PASOS A IMPLEMENTAR:
 * 1. Validar que todos los campos existan y cumplan reglas
 * 2. Devolver { valid: true } o { valid: false, errors: [...] }
 */

/**
 * Valida el body de register
 * @param {object} body - req.body
 * @returns {{ valid: boolean, errors?: string[] }}
 */
export function validateRegisterRequest(body) {
  const errors = [];

  // TODO: Validar username (obligatorio, string, min 3, max 20)
  // if (!body.username || typeof body.username !== 'string') errors.push('username is required');
  // if (body.username.length < 3 || body.username.length > 20) errors.push('username must be 3-20 chars');

  // TODO: Validar password (obligatorio, string, min 4)
  // if (!body.password || typeof body.password !== 'string') errors.push('password is required');
  // if (body.password.length < 4) errors.push('password must be at least 4 chars');

  // TODO: Validar minecraftUuid (obligatorio)
  // if (!body.minecraftUuid || typeof body.minecraftUuid !== 'string') errors.push('minecraftUuid is required');

  // TODO: Validar nick (obligatorio, string, min 1, max 32)
  // if (!body.nick || typeof body.nick !== 'string') errors.push('nick is required');
  // if (body.nick.length < 1 || body.nick.length > 32) errors.push('nick must be 1-32 chars');

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return { valid: true };
}
