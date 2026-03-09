/**
 * Middleware para hacer logging de todas las peticiones entrantes.
 * 
 * Útil para monitorear qué endpoints se llaman, qué métodos (GET/POST) y origen (IP/Agent).
 *
 * PASOS A IMPLEMENTAR:
 * 1. Usar util/logger para registrar (p.ej.: logger.info(`[REQ] ${req.method} ${req.url}`))
 * 2. No olvidar llamar a next() al final
 */

import { logger } from '../utils/logger.js'; // O donde tengas tu logger util

export const requestLoggerMiddleware = (req, res, next) => {
    // TODO: Registrar request properties
    // logger.info(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} - IP: ${req.ip}`);

    next(); // Pasa la petición al siguiente middleware o controlador
};
