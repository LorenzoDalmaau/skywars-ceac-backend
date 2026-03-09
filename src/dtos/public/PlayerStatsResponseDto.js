/**
 * DTO para las estadísticas de un solo jugador
 * 
 * PASOS A IMPLEMENTAR:
 * 1. Transformar datos de DB (wins, kills, deaths, matchesPlayed) a su respectivo DTO
 * 2. Calcular campos derivados (winRate, kdRatio) aquí si The Service no los calcula.
 */

export function formatPlayerStats(playerData) {
    // TODO: Mappear playerData y asegurar que campos winRate y kdRatio están disponibles
    return {
        playerId: playerData?.playerId,
        username: playerData?.username,
        wins: playerData?.wins || 0,
        kills: playerData?.kills || 0,
        deaths: playerData?.deaths || 0,
        matchesPlayed: playerData?.matchesPlayed || 0,
        // winRate y kdRatio calculados opcionalmente si el DTO lo hace:
        winRate: playerData?.winRate || 0,
        kdRatio: playerData?.kdRatio || 0
    };
}
