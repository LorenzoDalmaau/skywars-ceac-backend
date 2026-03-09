/**
 * DTO para el Ranking Global (Página del leaderboard)
 * 
 * PASOS A IMPLEMENTAR:
 * 1. Recibir el array de ranking directamente del Service/Repository.
 * 2. Mappear el array con los campos (playerId, username, wins, kills, deaths, matchesPlayed).
 */

export function formatRanking(rankingArray) {
    // TODO: Retornar array formateado con el mapeo map() para asegurar contrato JSON
    if (!Array.isArray(rankingArray)) return [];

    return rankingArray.map(item => ({
        playerId: item.playerId,
        username: item.username,
        wins: item.wins || 0,
        kills: item.kills || 0,
        deaths: item.deaths || 0,
        matchesPlayed: item.matchesPlayed || 0
    }));
}
