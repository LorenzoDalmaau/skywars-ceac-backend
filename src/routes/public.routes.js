/**
 * Rutas públicas (frontend)
 *
 * GET /api/v1/public/ranking
 * GET /api/v1/public/matches
 * GET /api/v1/public/matches/:matchId
 * GET /api/v1/public/players/:playerId/stats
 * GET /api/v1/public/players/:playerId/matches
 * GET /api/v1/public/dashboard/summary
 *
 * No requieren autenticación.
 */

import { Router } from 'express';
import { PublicController } from '../controllers/PublicController.js';

export const router = Router();

router.get('/ranking', PublicController.getRanking.bind(PublicController));
router.get('/matches', PublicController.getMatches.bind(PublicController));
router.get('/matches/:matchId', PublicController.getMatchDetail.bind(PublicController));
router.get('/players/:playerId/stats', PublicController.getPlayerStats.bind(PublicController));
router.get('/players/:playerId/matches', PublicController.getPlayerMatches.bind(PublicController));
router.get('/dashboard/summary', PublicController.getDashboardSummary.bind(PublicController));
