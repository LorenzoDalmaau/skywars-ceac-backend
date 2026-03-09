/**
 * Service de autenticación
 *
 * Lógica de negocio para registro y login.
 * Usa UserRepository, PlayerRepository y hash.js
 *
 * PASOS A IMPLEMENTAR:
 * 1. register: comprobar si username existe → crear user + player → devolver { userId, playerId }
 * 2. login: buscar user → comparar password → obtener player → devolver { userId, playerId }
 */

import { UserRepository } from '../repositories/UserRepository.js';
import { PlayerRepository } from '../repositories/PlayerRepository.js';
import { hashPassword, comparePassword } from '../utils/hash.js';
import { logger } from '../utils/logger.js';

export const AuthService = {
  async register({ username, password, minecraftUuid, nick }) {
    // TODO: 1. Comprobar si el usuario ya existe
    // const existing = await UserRepository.findByUsername(username);
    // if (existing) throw new Error('USER_EXISTS'); // 409

    // TODO: 2. Hashear la contraseña
    // const passwordHash = await hashPassword(password);

    // TODO: 3. Crear usuario
    // const user = await UserRepository.create({ username, passwordHash });

    // TODO: 4. Crear jugador asociado
    // const player = await PlayerRepository.create({ userId: user.id, nick });

    // TODO: 5. logger.info('User registered', { username });
    // return { userId: user.id, playerId: player.id };

    return { userId: 'uuid-user', playerId: 'uuid-player' }; // placeholder
  },

  async login({ username, password }) {
    // TODO: 1. Buscar usuario
    // const user = await UserRepository.findByUsername(username);
    // if (!user) throw new Error('USER_NOT_FOUND'); // 404

    // TODO: 2. Comparar contraseña
    // const ok = await comparePassword(password, user.password_hash);
    // if (!ok) {
    //   logger.warn('Login failed', { username });
    //   throw new Error('INVALID_CREDENTIALS'); // 401
    // }

    // TODO: 3. Obtener player
    // const player = await PlayerRepository.findByUserId(user.id);
    // if (!player) throw new Error('PLAYER_NOT_FOUND');

    // TODO: 4. logger.info('Login successful', { username });
    // return { userId: user.id, playerId: player.id };

    return { userId: 'uuid-user', playerId: 'uuid-player' }; // placeholder
  },
};
