/**
 * Utilidad para generar UUIDs v4
 *
 * PASOS A IMPLEMENTAR:
 * 1. Node 20+ incluye crypto.randomUUID() nativo
 * 2. Usar en UserRepository, PlayerRepository, MatchRepository, KillRepository al crear entidades
 */

import crypto from 'crypto';

/**
 * Genera un UUID v4
 * @returns {string}
 */
export function generateUuid() {
  return crypto.randomUUID();
}
