/**
 * Controller de endpoints internos (plugin)
 *
 * Todos requieren Bearer token (internalAuthMiddleware).
 * Endpoints: health, createMatch, startMatch, registerKill, finishMatch
 *
 * PASOS A IMPLEMENTAR:
 * 1. health: devolver { status: 'ok', service, version }
 * 2. createMatch: validar DTO → MatchService.createMatch
 * 3. startMatch: validar DTO → MatchService.startMatch
 * 4. registerKill: validar DTO → MatchService.registerKill
 * 5. finishMatch: validar DTO → MatchService.finishMatch
 * 6. Manejar errores MATCH_EXISTS (409), MATCH_NOT_FOUND (404), etc.
 */

import { MatchService } from '../services/MatchService.js';
import { formatSuccess } from '../dtos/common/ApiSuccessResponseDto.js';
import { env } from '../config/env.js';
export const InternalController = {
  health(req, res) {
    return res.status(200).json(
      formatSuccess('Backend online', {
        status: 'ok',
        service: env.APP_NAME || 'skywars-backend',
        version: env.APP_VERSION || '1.0.0',
      })
    );
  },

  async createMatch(req, res, next) {
    try {
      // TODO: Validar body con validateCreateMatchRequest
      const result = await MatchService.createMatch(req.body);
      return res.status(200).json(formatSuccess('Match created successfully', result));
    } catch (error) {
      if (error.message === 'MATCH_EXISTS') return res.status(409).json({ success: false, message: 'Match already exists' });
      if (error.message === 'PLAYER_NOT_FOUND') return res.status(404).json({ success: false, message: 'Player not found' });
      next(error);
    }
  },

  async startMatch(req, res, next) {
    try {
      const result = await MatchService.startMatch(req.body);
      return res.status(200).json(formatSuccess('Match started successfully', result));
    } catch (error) {
      if (error.message === 'MATCH_NOT_FOUND') return res.status(404).json({ success: false, message: 'Match not found' });
      if (error.message === 'INVALID_STATE') return res.status(409).json({ success: false, message: 'Invalid match state' });
      next(error);
    }
  },

  async registerKill(req, res, next) {
    try {
      const result = await MatchService.registerKill(req.body);
      return res.status(200).json(formatSuccess('Kill registered successfully', result));
    } catch (error) {
      if (error.message === 'PLAYERS_NOT_IN_MATCH') return res.status(409).json({ success: false, message: 'Players not in match' });
      next(error);
    }
  },

  async finishMatch(req, res, next) {
    try {
      const result = await MatchService.finishMatch(req.body);
      return res.status(200).json(formatSuccess('Match finished successfully', result));
    } catch (error) {
      if (error.message === 'WINNER_NOT_IN_MATCH') return res.status(409).json({ success: false, message: 'Winner not in match' });
      next(error);
    }
  },
};
