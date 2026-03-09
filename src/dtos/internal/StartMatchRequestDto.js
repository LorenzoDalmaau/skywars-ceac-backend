/**
 * DTO para validar POST /api/v1/internal/matches/start
 *
 * Campos: matchId, startedAt (timestamp ms)
 *
 * PASOS A IMPLEMENTAR:
 * 1. Validar matchId obligatorio
 * 2. Validar startedAt obligatorio (número o string)
 */

export function validateStartMatchRequest(body) {
  const errors = [];

  // TODO: Validar matchId
  // TODO: Validar startedAt

  if (errors.length > 0) return { valid: false, errors };
  return { valid: true };
}
