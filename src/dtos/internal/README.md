# 📁 dtos/internal

## ¿Para qué sirve esta carpeta?
Contiene los DTOs específicos para la comunicación interna entre el Plugin de Minecraft y el Backend. Validarán todos los payloads que envía el servidor de juego (crear partidas, iniciar partidas, registrar muertes).

## Archivos
- `CreateMatchRequestDto.js`: Valida los datos al registrar una nueva partida (`matchId`, `arena`, `players`, `createdAt`).
- `StartMatchRequestDto.js`: Valida los datos al iniciar partida (`matchId`, `startedAt`).
- `RegisterKillRequestDto.js`: Valida la información de kills (`matchId`, `killerPlayerId`, `victimPlayerId`, `createdAt`).
- `FinishMatchRequestDto.js`: Valida el final de la partida (`matchId`, `winnerPlayerId`, `endedAt`).
- `HealthResponseDto.js`: Formato para la respuesta de salud del backend.
