/**
 * DTO para validar POST /api/v1/internal/matches/finish
 *
 * Campos: matchId, winnerPlayerId, endedAt
 */

export function validateFinishMatchRequest(body) {
  const errors = [];

  // TODO: Validar matchId, winnerPlayerId, endedAt

  if (errors.length > 0) return { valid: false, errors };
  return { valid: true };
}
