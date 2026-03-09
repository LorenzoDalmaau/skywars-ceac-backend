/**
 * Punto de entrada de todas las rutas bajo /api/v1
 */

import { Router } from 'express';
import { router as healthRouter } from './health.routes.js';
import { router as authRouter } from './auth.routes.js';
import { router as internalRouter } from './internal.routes.js';
import { router as publicRouter } from './public.routes.js';

export const router = Router();

// Health check público (GET, sin auth) — para probes y frontend
router.use('/health', healthRouter);

// Auth (plugin, sin Bearer) — register, login
router.use('/auth', authRouter);

// Internal (plugin, requiere Bearer) — health, matches
router.use('/internal', internalRouter);

// Public (frontend, solo lectura)
router.use('/public', publicRouter);
