/**
 * DTO para validar POST /api/v1/internal/matches/create
 *
 * Campos esperados:
 * - matchId: string UUID (obligatorio)
 * - arena: string (obligatorio)
 * - players: array de exactamente 4 elementos, cada uno con playerId
 * - createdAt: number (timestamp ms) o string ISO
 *
 * Reglas: no playerId repetidos, todos deben existir en BD
 *
 * PASOS A IMPLEMENTAR:
 * 1. Validar matchId, arena, createdAt
 * 2. Validar que players sea array de 4 elementos
 * 3. Validar que cada elemento tenga playerId
 * 4. Validar que no haya playerId duplicados
 * 5. La existencia en BD se valida en el Service
 */

/**
 * @param {object} body - req.body
 * @returns {{ valid: boolean, errors?: string[] }}
 */
export function validateCreateMatchRequest(body) {
  const errors = [];

  // TODO: Validar matchId
  // if (!body.matchId || typeof body.matchId !== 'string') errors.push('matchId is required');

  // TODO: Validar arena
  // if (!body.arena || typeof body.arena !== 'string') errors.push('arena is required');

  // TODO: Validar players (array de 4 elementos con playerId)
  // if (!Array.isArray(body.players) || body.players.length !== 4) {
  //   errors.push('players must be an array of exactly 4 elements');
  // } else {
  //   const ids = new Set();
  //   body.players.forEach((p, i) => {
  //     if (!p || !p.playerId) errors.push(`players[${i}] must have playerId`);
  //     else if (ids.has(p.playerId)) errors.push('duplicate playerId in players');
  //     else ids.add(p.playerId);
  //   });
  // }

  // TODO: Validar createdAt
  // if (body.createdAt === undefined || body.createdAt === null) errors.push('createdAt is required');

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return { valid: true };
}
