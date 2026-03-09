/**
 * DTO para la respuesta del Match Detail
 *
 * PASOS A IMPLEMENTAR:
 * 1. Recibir los datos de la partida (match) junto con sus participantes y kills.
 * 2. Dar formato estructurado con: matchId, arena, status, winnerPlayerId, etc...
 * 3. Anidar un array de `players` y de `kills`.
 */

export function formatMatchDetail(match, players, kills) {
    // TODO: Retornar objeto formateado con los datos de las tablas matches, match_players y kills
    return {
        matchId: match?.id,
        arena: match?.arena,
        status: match?.status,
        winnerPlayerId: match?.winner_player_id,
        winnerUsername: match?.winnerUsername || null,
        startedAt: match?.started_at,
        endedAt: match?.ended_at,
        players: players || [],
        kills: kills || []
    };
}
