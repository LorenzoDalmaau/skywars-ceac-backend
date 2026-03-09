/**
 * Service para manejar las estadísticas agregadas.
 * 
 * Lógica de negocio para:
 * - Actualizar estadísticas cada vez que termine una partida
 * - Cachear resultados o derivar el winRate/kdRatio
 *
 * PASOS A IMPLEMENTAR:
 * 1. updateStatsOnMatchFinish(matchId): Llama a Repositories para sumar kills, wins (MatchService lo usará)
 * 2. getPlayerStats(playerId): Lógica que orquesta StatsRepository o cálculos al vuelo
 * 3. updateCachedRanking(): Posible tarea en cron para evitar sobrecargar a public API
 */

import { StatsRepository } from '../repositories/StatsRepository.js';

export const StatsService = {
    async updateStatsOnMatchFinish(matchId, winnerPlayerId, killsArr) {
        // TODO: Orquestar actualización:
        // 1. Obtener a todos los jugadores de matchId
        // 2. Por cada jugador, sumar a `matchesPlayed` + 1
        // 3. Sumar `wins` + 1 al winnerPlayerId
        // 4. Sumar `kills` o `deaths` según array killsArr
    },

    async getPlayerStats(playerId) {
        // TODO: Llamar a StatsRepository.upsertPlayerStats / select stats
    }
};
