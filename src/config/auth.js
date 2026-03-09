/**
 * Configuración de autenticación para la API interna (plugin)
 *
 * El plugin usa un Bearer token fijo (PLUGIN_INTERNAL_TOKEN).
 * Los endpoints /internal/* deben validar este token.
 *
 * PASOS A IMPLEMENTAR:
 * 1. Asegurarte de que PLUGIN_INTERNAL_TOKEN esté en .env
 * 2. Usar validateInternalToken en internalAuthMiddleware.js
 */

import { env } from './env.js';

/**
 * Valida que el token del header coincida con el configurado
 * @param {string} token - Bearer token recibido
 * @returns {boolean}
 */
export function validateInternalToken(token) {
  if (!token || typeof token !== 'string') return false;
  return token.trim() === env.PLUGIN_INTERNAL_TOKEN;
}
