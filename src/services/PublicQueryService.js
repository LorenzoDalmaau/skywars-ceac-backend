/**
 * Service de consultas públicas (para el frontend)
 *
 * Solo lectura. Calcula ranking, listado de partidas, detalle, stats por jugador, dashboard.
 *
 * PASOS A IMPLEMENTAR:
 * 1. getRanking: consulta agregada de wins, kills, deaths por jugador. Orden: más wins, luego más kills
 * 2. getMatches: listado paginado con winner info
 * 3. getMatchDetail: partida + jugadores + kills
 * 4. getPlayerStats: wins, kills, deaths, winRate, kdRatio
 * 5. getPlayerMatches: historial de partidas del jugador
 * 6. getDashboardSummary: totalMatches, totalPlayers, totalKills, latestMatches
 */

import { MatchRepository } from '../repositories/MatchRepository.js';
import { KillRepository } from '../repositories/KillRepository.js';
import { MatchPlayerRepository } from '../repositories/MatchPlayerRepository.js';
import { PlayerRepository } from '../repositories/PlayerRepository.js';
export const PublicQueryService = {
  async getRanking() {
    // TODO: Query compleja con agregaciones sobre matches, match_players, kills
    // Wins = partidas donde winner_player_id = player.id
    // Kills = COUNT de kills donde killer_player_id = player.id
    // Deaths = COUNT de kills donde victim_player_id = player.id
    // Order BY wins DESC, kills DESC
    return [];
  },

  async getMatches(page = 1, limit = 10) {
    // TODO: MatchRepository.findAllPaginated + JOIN con players/users para winnerUsername
    const { rows, total } = await MatchRepository.findAllPaginated(page, limit);
    return { items: rows, page, limit, total };
  },

  async getMatchDetail(matchId) {
    // TODO: MatchRepository.findById + MatchPlayerRepository.findByMatchId + KillRepository.findByMatchId
    return null;
  },

  async getPlayerStats(playerId) {
    // TODO: Calcular wins, kills, deaths, matchesPlayed, winRate, kdRatio
    return null;
  },

  async getPlayerMatches(playerId) {
    // TODO: Partidas donde el jugador participó, con result (WIN/LOSS), kills
    return [];
  },

  async getDashboardSummary() {
    // TODO: totalMatches, totalPlayers, totalKills, latestMatches (últimas 5-10)
    return {
      totalMatches: 0,
      totalPlayers: 0,
      totalKills: 0,
      latestMatches: [],
    };
  },
};
