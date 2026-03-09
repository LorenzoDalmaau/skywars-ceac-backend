/**
 * Rutas internas (plugin)
 *
 * Todas requieren: Authorization: Bearer <PLUGIN_INTERNAL_TOKEN>
 *
 * POST /api/v1/internal/health
 * POST /api/v1/internal/matches/create
 * POST /api/v1/internal/matches/start
 * POST /api/v1/internal/matches/kill
 * POST /api/v1/internal/matches/finish
 */

import { Router } from 'express';
import { InternalController } from '../controllers/InternalController.js';
import { internalAuthMiddleware } from '../middlewares/internalAuthMiddleware.js';
import { validateDtoMiddleware } from '../middlewares/validateDtoMiddleware.js';
import { validateCreateMatchRequest } from '../dtos/internal/CreateMatchRequestDto.js';
import { validateStartMatchRequest } from '../dtos/internal/StartMatchRequestDto.js';
import { validateRegisterKillRequest } from '../dtos/internal/RegisterKillRequestDto.js';
import { validateFinishMatchRequest } from '../dtos/internal/FinishMatchRequestDto.js';

export const router = Router();

// Todas las rutas internas requieren token
router.use(internalAuthMiddleware);

// POST /api/v1/internal/health (el plugin usa POST)
router.post('/health', InternalController.health);

// POST /api/v1/internal/matches/create
router.post(
  '/matches/create',
  validateDtoMiddleware(validateCreateMatchRequest),
  InternalController.createMatch.bind(InternalController)
);

// POST /api/v1/internal/matches/start
router.post(
  '/matches/start',
  validateDtoMiddleware(validateStartMatchRequest),
  InternalController.startMatch.bind(InternalController)
);

// POST /api/v1/internal/matches/kill
router.post(
  '/matches/kill',
  validateDtoMiddleware(validateRegisterKillRequest),
  InternalController.registerKill.bind(InternalController)
);

// POST /api/v1/internal/matches/finish
router.post(
  '/matches/finish',
  validateDtoMiddleware(validateFinishMatchRequest),
  InternalController.finishMatch.bind(InternalController)
);
