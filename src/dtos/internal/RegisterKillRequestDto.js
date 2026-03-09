/**
 * DTO para validar POST /api/v1/internal/matches/kill
 *
 * Campos: matchId, killerPlayerId, victimPlayerId, createdAt
 * Regla: killerPlayerId !== victimPlayerId
 *
 * PASOS A IMPLEMENTAR:
 * 1. Validar todos los campos obligatorios
 * 2. Validar que killerPlayerId !== victimPlayerId
 */

export function validateRegisterKillRequest(body) {
  const errors = [];

  // TODO: Validar matchId, killerPlayerId, victimPlayerId, createdAt
  // TODO: if (body.killerPlayerId === body.victimPlayerId) errors.push('killer and victim must be different');

  if (errors.length > 0) return { valid: false, errors };
  return { valid: true };
}
