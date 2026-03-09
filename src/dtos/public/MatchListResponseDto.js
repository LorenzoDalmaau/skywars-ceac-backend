/**
 * DTO para la respuesta de Lista de Partidas Paginada (Match List)
 *
 * PASOS A IMPLEMENTAR:
 * 1. Transformar el array de "matches" en un formato estándar devolviendo items, page, limit, total.
 */

export function formatMatchList(matches, page, limit, total) {
    // TODO: Retornar objeto con pagination y array formatenado de items
    return {
        items: matches.map(m => ({
            matchId: m.id,
            arena: m.arena,
            status: m.status,
            winnerPlayerId: m.winner_player_id,
            winnerUsername: m.winner_username || null,
            startedAt: m.started_at,
            endedAt: m.ended_at
        })),
        page,
        limit,
        total
    };
}
