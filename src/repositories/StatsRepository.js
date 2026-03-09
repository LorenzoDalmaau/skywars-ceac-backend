/**
 * Repository para recuperar y almacenar estadísticas generales / agregadas.
 * 
 * ¿Por qué usar StatsRepository?
 * - Si decides guardar estadísticas pre-calculadas en lugar de hacer SUM/COUNT cada vez en la base de datos (materialized views o tabla `stats`).
 *
 * PASOS A IMPLEMENTAR:
 * 1. findGlobalStats(): SELECT a la vista/tabla de stats globales (totalPlayers, totalMatches, totalKills)
 * 2. upsertPlayerStats(playerId): UPDATE O INSERT en una posible tabla player_stats
 * 3. updateGlobalStats(): Incrementar contadores estáticos (matches++, kills++)
 */

import { pool } from '../config/database.js'; // Asumiendo que usas pool

export const StatsRepository = {
    async findGlobalStats() {
        // TODO: Ejecutar query 'SELECT * FROM global_stats LIMIT 1'
        return null;
    },

    async upsertPlayerStats(playerId, statsData) {
        // TODO: Guardar u actualizar 'player_stats' en base a playerId
        // Ej: INSERT INTO player_stats ... ON CONFLICT (player_id) DO UPDATE ...
        return null;
    }
};
