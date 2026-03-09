/**
 * Middleware que valida el Bearer token del plugin en endpoints internos
 *
 * Lee el header: Authorization: Bearer <token>
 * Compara con PLUGIN_INTERNAL_TOKEN de env.
 * Si no coincide o falta → 401 Unauthorized
 *
 * PASOS A IMPLEMENTAR:
 * 1. Extraer el token del header
 * 2. Llamar a validateInternalToken(token)
 * 3. Si no válido → res.status(401).json({ success: false, message: 'Unauthorized' })
 * 4. Si válido → next()
 */

import { validateInternalToken } from '../config/auth.js';

export function internalAuthMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  // TODO: Extraer "Bearer <token>"
  // const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!validateInternalToken(token)) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized',
    });
  }

  next();
}
