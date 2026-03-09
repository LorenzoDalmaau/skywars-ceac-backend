# 📁 dtos/public

## ¿Para qué sirve esta carpeta?
Contiene los DTOs para formatear la respuesta enviada al Frontend (aplicación web) a través de los endpoints públicos (`/api/v1/public/*`). Estos DTOs no suelen requerir validación de body, porque son peticiones GET enfocadas a dar formato estricto a las estadísticas y listados mostrados en la UI.

## Archivos
- `RankingResponseDto.js`: Formato para el ranking global de jugadores.
- `MatchListResponseDto.js`: Formato para el listado paginado de partidas.
- `MatchDetailResponseDto.js`: Formato de información detallada de una partida.
- `PlayerStatsResponseDto.js`: Formato de las estadísticas de un solo jugador.
- `DashboardSummaryResponseDto.js`: Formato del dashboard general (métricas acumuladas).
