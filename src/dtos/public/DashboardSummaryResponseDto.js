/**
 * DTO para la respuesta del Dashboard Summary
 *
 * PASOS A IMPLEMENTAR:
 * 1. Definir una función que reciba los datos crudos de base de datos (Ej: totalMatches, totalPlayers, etc.)
 * 2. Mappearlos a un objeto final limpio según el "12. API pública" de backend_completo_skywars_definitivo.md
 */

export function formatDashboardSummary(rawData) {
    // TODO: Retornar objeto con: totalMatches, totalPlayers, totalKills, latestMatches array formated
    return {
        totalMatches: rawData?.totalMatches || 0,
        totalPlayers: rawData?.totalPlayers || 0,
        totalKills: rawData?.totalKills || 0,
        latestMatches: rawData?.latestMatches || []
    };
}
