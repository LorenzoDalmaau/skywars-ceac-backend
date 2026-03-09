/**
 * Service de partidas (internas, para el plugin)
 *
 * PASOS A IMPLEMENTAR:
 * 1. createMatch: validar match no existe, players existen, crear match + match_players
 * 2. startMatch: actualizar estado a STARTED
 * 3. registerKill: validar killer/victim en partida, insertar kill
 * 4. finishMatch: validar winner en partida, actualizar match
 */

import { MatchRepository } from '../repositories/MatchRepository.js';
import { MatchPlayerRepository } from '../repositories/MatchPlayerRepository.js';
import { KillRepository } from '../repositories/KillRepository.js';
import { PlayerRepository } from '../repositories/PlayerRepository.js';
import { logger } from '../utils/logger.js';

export const MatchService = {
  async createMatch({ matchId, arena, players, createdAt }) {
    // TODO: 1. Comprobar que la partida no existe
    // const existing = await MatchRepository.findById(matchId);
    // if (existing) throw new Error('MATCH_EXISTS'); // 409

    // TODO: 2. Extraer playerIds y comprobar que los 4 existen
    // const playerIds = players.map((p) => p.playerId);
    // const found = await PlayerRepository.findByIds(playerIds);
    // if (found.length !== 4) throw new Error('PLAYER_NOT_FOUND'); // 404

    // TODO: 3. Crear partida
    // await MatchRepository.create({ id: matchId, arena, status: 'CREATED' });

    // TODO: 4. Crear match_players
    // await MatchPlayerRepository.createMany(matchId, playerIds);

    // TODO: 5. logger.info('Match created', { matchId, arena });
    return { matchId }; // matchId viene de req.body
  },

  async startMatch({ matchId, startedAt }) {
    // TODO: 1. Buscar partida
    // const match = await MatchRepository.findById(matchId);
    // if (!match) throw new Error('MATCH_NOT_FOUND'); // 404
    // if (match.status !== 'CREATED') throw new Error('INVALID_STATE'); // 409

    // TODO: 2. Actualizar estado
    // await MatchRepository.updateStatus(matchId, 'STARTED', { startedAt });

    // TODO: 3. logger.info('Match started', { matchId });
    return { matchId };
  },

  async registerKill({ matchId, killerPlayerId, victimPlayerId, createdAt }) {
    // TODO: 1. Comprobar que killer y victim están en la partida
    // const inMatch = await MatchPlayerRepository.arePlayersInMatch(matchId, [killerPlayerId, victimPlayerId]);
    // if (!inMatch) throw new Error('PLAYERS_NOT_IN_MATCH'); // 404/409

    // TODO: 2. Insertar kill
    // await KillRepository.create({ matchId, killerPlayerId, victimPlayerId, createdAt });

    // TODO: 3. logger.info('Kill registered', { matchId, killerPlayerId, victimPlayerId });
    return { matchId };
  },

  async finishMatch({ matchId, winnerPlayerId, endedAt }) {
    // TODO: 1. Comprobar que el ganador está en la partida
    // const inMatch = await MatchPlayerRepository.arePlayersInMatch(matchId, [winnerPlayerId]);
    // if (!inMatch) throw new Error('WINNER_NOT_IN_MATCH'); // 404/409

    // TODO: 2. Actualizar partida (winner, status, ended_at)
    // await MatchRepository.updateWinner(matchId, winnerPlayerId, endedAt);

    // TODO: 3. logger.info('Match finished', { matchId, winnerPlayerId });
    return { matchId, winnerPlayerId };
  },
};
