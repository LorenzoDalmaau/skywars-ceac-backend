/**
 * Controller de endpoints públicos (frontend)
 *
 * Endpoints de solo lectura. No requieren autenticación.
 * GET /public/ranking, /public/matches, /public/matches/:matchId, etc.
 *
 * PASOS A IMPLEMENTAR:
 * 1. getRanking → PublicQueryService.getRanking
 * 2. getMatches → PublicQueryService.getMatches(page, limit)
 * 3. getMatchDetail → PublicQueryService.getMatchDetail(matchId)
 * 4. getPlayerStats → PublicQueryService.getPlayerStats(playerId)
 * 5. getPlayerMatches → PublicQueryService.getPlayerMatches(playerId)
 * 6. getDashboardSummary → PublicQueryService.getDashboardSummary
 * 7. Responder 404 si match/player no encontrado
 */

import { PublicQueryService } from '../services/PublicQueryService.js';
import { formatSuccess } from '../dtos/common/ApiSuccessResponseDto.js';

export const PublicController = {
  async getRanking(req, res, next) {
    try {
      const data = await PublicQueryService.getRanking();
      return res.status(200).json(formatSuccess('Ranking fetched successfully', data));
    } catch (error) {
      next(error);
    }
  },

  async getMatches(req, res, next) {
    try {
      const page = parseInt(req.query.page, 10) || 1;
      const limit = parseInt(req.query.limit, 10) || 10;
      const data = await PublicQueryService.getMatches(page, limit);
      return res.status(200).json(formatSuccess('Matches fetched successfully', data));
    } catch (error) {
      next(error);
    }
  },

  async getMatchDetail(req, res, next) {
    try {
      const { matchId } = req.params;
      const data = await PublicQueryService.getMatchDetail(matchId);
      if (!data) return res.status(404).json({ success: false, message: 'Match not found' });
      return res.status(200).json(formatSuccess('Match detail fetched successfully', data));
    } catch (error) {
      next(error);
    }
  },

  async getPlayerStats(req, res, next) {
    try {
      const { playerId } = req.params;
      const data = await PublicQueryService.getPlayerStats(playerId);
      if (!data) return res.status(404).json({ success: false, message: 'Player not found' });
      return res.status(200).json(formatSuccess('Player stats fetched successfully', data));
    } catch (error) {
      next(error);
    }
  },

  async getPlayerMatches(req, res, next) {
    try {
      const { playerId } = req.params;
      const data = await PublicQueryService.getPlayerMatches(playerId);
      return res.status(200).json(formatSuccess('Player matches fetched successfully', data));
    } catch (error) {
      next(error);
    }
  },

  async getDashboardSummary(req, res, next) {
    try {
      const data = await PublicQueryService.getDashboardSummary();
      return res.status(200).json(formatSuccess('Dashboard summary fetched successfully', data));
    } catch (error) {
      next(error);
    }
  },
};
