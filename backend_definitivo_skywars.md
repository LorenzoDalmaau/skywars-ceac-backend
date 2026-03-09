# Documento definitivo del Backend
## Proyecto SkyWars CEAC — Node.js + Express
## Contrato Plugin ↔ Backend + Arquitectura interna

---

# 1. Objetivo del backend

El backend será la **fuente de verdad del sistema**.

Su responsabilidad será:

- registrar usuarios
- autenticar usuarios
- almacenar jugadores reales del sistema
- registrar partidas
- registrar participantes de cada partida
- registrar kills
- registrar ganador
- exponer datos futuros al frontend
- servir como centro de persistencia entre plugin, base de datos y web

El backend **no controla la lógica del juego dentro de Minecraft**.  
La lógica del juego la decide el plugin.

El backend recibe eventos del plugin y los persiste.

---

# 2. Stack tecnológico

- **Runtime:** Node.js
- **Framework:** Express.js
- **Base de datos:** PostgreSQL
- **Arquitectura interna:** controller / service / repository / dto / config
- **Formato de intercambio:** JSON
- **Autenticación interna plugin → backend:** Bearer Token

---

# 3. Objetivo funcional del backend en el MVP

El backend debe permitir este flujo mínimo:

1. un jugador se registra desde Minecraft
2. un jugador inicia sesión desde Minecraft
3. el plugin crea una partida
4. el plugin informa del inicio real de la partida
5. el plugin informa de kills
6. el plugin informa del ganador
7. el backend persiste todo en PostgreSQL

---

# 4. Principios de arquitectura

## 4.1 Separación de responsabilidades

### Controller
Recibe peticiones HTTP y devuelve respuestas HTTP.

### Service
Contiene la lógica de negocio.

### Repository
Contiene el acceso a base de datos.

### DTO
Define contratos de entrada y salida.

### Config
Centraliza variables de entorno, seguridad y conexión a base de datos.

---

## 4.2 El backend no decide la lógica de juego

El backend **no debe decidir**:

- quién gana
- cuándo empieza una partida
- cuándo muere un jugador
- qué jugadores son seleccionados

Todo eso lo decide el plugin.

El backend solo:

- valida
- persiste
- responde

---

## 4.3 La identidad real del jugador no viene de Minecraft

En el stand, el `Minecraft UUID` no representa al jugador real.

Por tanto:

- `minecraftUuid` = identificador de conexión/contexto
- `playerId` = identidad real del jugador en el sistema
- `userId` = identidad de cuenta del sistema

El backend debe usar siempre `playerId` como identidad estadística.

---

# 5. Estructura recomendada del backend

```text
src/
  app.js
  server.js

  config/
    env.js
    database.js
    auth.js

  routes/
    auth.routes.js
    internal.routes.js

  controllers/
    AuthController.js
    InternalController.js
    HealthController.js

  services/
    AuthService.js
    MatchService.js
    HealthService.js

  repositories/
    UserRepository.js
    PlayerRepository.js
    MatchRepository.js
    MatchPlayerRepository.js
    KillRepository.js

  dtos/
    auth/
      RegisterRequestDto.js
      LoginRequestDto.js
      AuthResponseDto.js
    internal/
      HealthResponseDto.js
      CreateMatchRequestDto.js
      StartMatchRequestDto.js
      RegisterKillRequestDto.js
      FinishMatchRequestDto.js
    common/
      ApiSuccessResponseDto.js
      ApiErrorResponseDto.js

  middlewares/
    internalAuthMiddleware.js
    errorHandlerMiddleware.js
    validateDtoMiddleware.js
    notFoundMiddleware.js

  utils/
    uuid.js
    logger.js
    time.js
```

---

# 6. Responsabilidad por capas

## 6.1 Controllers

### `AuthController`
Gestiona:
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`

### `InternalController`
Gestiona:
- `POST /api/v1/internal/matches/create`
- `POST /api/v1/internal/matches/start`
- `POST /api/v1/internal/matches/kill`
- `POST /api/v1/internal/matches/finish`

### `HealthController`
Gestiona:
- `POST /api/v1/internal/health`

---

## 6.2 Services

### `AuthService`
Responsable de:
- registrar usuario
- validar credenciales
- crear o recuperar `player`
- devolver `userId` y `playerId`

### `MatchService`
Responsable de:
- crear partida
- asociar jugadores a la partida
- marcar inicio
- registrar kills
- marcar ganador
- cerrar partida

### `HealthService`
Responsable de:
- verificar que la aplicación responde
- devolver estado del servicio

---

## 6.3 Repositories

### `UserRepository`
Operaciones sobre tabla `users`

### `PlayerRepository`
Operaciones sobre tabla `players`

### `MatchRepository`
Operaciones sobre tabla `matches`

### `MatchPlayerRepository`
Operaciones sobre tabla `match_players`

### `KillRepository`
Operaciones sobre tabla `kills`

---

## 6.4 DTOs

Los DTOs deben definir:

- formato esperado de entrada
- validaciones mínimas
- forma estándar de respuesta

---

## 6.5 Middlewares

### `internalAuthMiddleware`
Valida el Bearer Token del plugin en endpoints internos.

### `validateDtoMiddleware`
Valida payloads.

### `errorHandlerMiddleware`
Centraliza errores.

### `notFoundMiddleware`
Maneja rutas no encontradas.

---

# 7. Seguridad interna

Todos los endpoints internos del plugin deben requerir:

```http
Authorization: Bearer <PLUGIN_INTERNAL_TOKEN>
Content-Type: application/json
```

## Regla
Si el token no es válido:

- respuesta `401 Unauthorized`

---

# 8. Convención de IDs

Para evitar ambigüedades, se fija desde ya:

- `userId` → UUID string
- `playerId` → UUID string
- `matchId` → UUID string
- `killId` → UUID string

No se usarán enteros autoincrementales como IDs públicos.

---

# 9. Contrato API definitivo

---

# 9.1 Auth

## POST `/api/v1/auth/register`

Permite registrar una cuenta desde el plugin.

### Request

```json
{
  "username": "pepe",
  "password": "123456",
  "minecraftUuid": "connection-uuid",
  "nick": "Pepe"
}
```

### Validaciones
- `username`: obligatorio, string, min 3, max 20
- `password`: obligatoria, string, min 4
- `minecraftUuid`: obligatorio, string
- `nick`: obligatorio, string, min 1, max 32

### Comportamiento esperado
- crea un usuario si no existe
- crea un `player` asociado al usuario si no existe
- devuelve `userId` y `playerId`

### Response 200

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "userId": "uuid-user",
    "playerId": "uuid-player"
  }
}
```

### Response 400
Payload inválido

### Response 409
Usuario ya existente

### Response 500
Error interno

---

## POST `/api/v1/auth/login`

Permite autenticar una cuenta desde el plugin.

### Request

```json
{
  "username": "pepe",
  "password": "123456"
}
```

### Validaciones
- `username`: obligatorio
- `password`: obligatoria

### Comportamiento esperado
- valida usuario y contraseña
- recupera `playerId`
- devuelve `userId` y `playerId`

### Response 200

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "userId": "uuid-user",
    "playerId": "uuid-player"
  }
}
```

### Response 400
Payload inválido

### Response 401
Credenciales incorrectas

### Response 404
Usuario no encontrado

### Response 500
Error interno

---

# 9.2 Health interno

## POST `/api/v1/internal/health`

Endpoint de diagnóstico para el plugin.

### Headers requeridos
- `Authorization: Bearer <PLUGIN_INTERNAL_TOKEN>`

### Request

```json
{}
```

### Response 200

```json
{
  "success": true,
  "message": "Backend online",
  "data": {
    "status": "ok",
    "service": "skywars-backend",
    "version": "1.0.0"
  }
}
```

### Response 401
Token inválido

---

# 9.3 Endpoints internos de partidas

---

## POST `/api/v1/internal/matches/create`

Crea una partida y registra sus participantes.

### Headers requeridos
- `Authorization: Bearer <PLUGIN_INTERNAL_TOKEN>`

### Request

```json
{
  "matchId": "uuid-match",
  "arena": "pokemon_arena",
  "players": [
    { "playerId": "uuid-player-1" },
    { "playerId": "uuid-player-2" },
    { "playerId": "uuid-player-3" },
    { "playerId": "uuid-player-4" }
  ],
  "createdAt": 1731168000000
}
```

### Validaciones
- `matchId`: obligatorio, UUID string
- `arena`: obligatorio, string
- `players`: obligatorio, array exacto de 4 elementos
- cada elemento debe tener `playerId`
- `createdAt`: obligatorio, número timestamp o ISO string si prefieres normalizarlo

### Comportamiento esperado
- crea la partida en estado `CREATED` o `COUNTDOWN`
- inserta relación de participantes en `match_players`

### Response 200

```json
{
  "success": true,
  "message": "Match created successfully",
  "data": {
    "matchId": "uuid-match"
  }
}
```

### Response 400
Payload inválido

### Response 401
Token inválido

### Response 404
Algún `playerId` no existe

### Response 409
La partida ya existe

### Response 500
Error interno

---

## POST `/api/v1/internal/matches/start`

Marca el inicio real de una partida.

### Headers requeridos
- `Authorization: Bearer <PLUGIN_INTERNAL_TOKEN>`

### Request

```json
{
  "matchId": "uuid-match",
  "startedAt": 1731168010000
}
```

### Validaciones
- `matchId`: obligatorio
- `startedAt`: obligatorio

### Comportamiento esperado
- actualiza estado de la partida a `STARTED`
- guarda timestamp de inicio

### Response 200

```json
{
  "success": true,
  "message": "Match started successfully",
  "data": {
    "matchId": "uuid-match"
  }
}
```

### Response 400
Payload inválido

### Response 401
Token inválido

### Response 404
Match no encontrado

### Response 409
Match en estado inválido para iniciar

### Response 500
Error interno

---

## POST `/api/v1/internal/matches/kill`

Registra una kill de una partida.

### Headers requeridos
- `Authorization: Bearer <PLUGIN_INTERNAL_TOKEN>`

### Request

```json
{
  "matchId": "uuid-match",
  "killerPlayerId": "uuid-player-1",
  "victimPlayerId": "uuid-player-4",
  "createdAt": 1731168025000
}
```

### Validaciones
- `matchId`: obligatorio
- `killerPlayerId`: obligatorio
- `victimPlayerId`: obligatorio
- `killerPlayerId` ≠ `victimPlayerId`
- `createdAt`: obligatorio

### Comportamiento esperado
- registra la kill
- valida que killer y víctima pertenecen a la partida

### Response 200

```json
{
  "success": true,
  "message": "Kill registered successfully",
  "data": {
    "matchId": "uuid-match"
  }
}
```

### Response 400
Payload inválido

### Response 401
Token inválido

### Response 404
Match o player no encontrados

### Response 409
Operación inválida por estado o relaciones inconsistentes

### Response 500
Error interno

---

## POST `/api/v1/internal/matches/finish`

Marca la finalización de una partida y registra el ganador.

### Headers requeridos
- `Authorization: Bearer <PLUGIN_INTERNAL_TOKEN>`

### Request

```json
{
  "matchId": "uuid-match",
  "winnerPlayerId": "uuid-player-1",
  "endedAt": 1731168050000
}
```

### Validaciones
- `matchId`: obligatorio
- `winnerPlayerId`: obligatorio
- `endedAt`: obligatorio

### Comportamiento esperado
- marca la partida como `FINISHED`
- guarda `winnerPlayerId`
- guarda timestamp final

### Response 200

```json
{
  "success": true,
  "message": "Match finished successfully",
  "data": {
    "matchId": "uuid-match",
    "winnerPlayerId": "uuid-player-1"
  }
}
```

### Response 400
Payload inválido

### Response 401
Token inválido

### Response 404
Match o winner no encontrados

### Response 409
Match ya finalizado o estado inválido

### Response 500
Error interno

---

# 10. Política de errores acordada con el plugin

El backend debe permitir que el plugin aplique estas reglas:

## `register` o `login` fallan
- no autenticar al jugador

## `matches/create` falla
- el plugin no inicia countdown

## `matches/start` falla
- el plugin cancela la partida

## `matches/kill` falla
- el plugin registra error y continúa la partida

## `matches/finish` falla
- el plugin registra error, pero cierra la partida igualmente

---

# 11. Modelo de base de datos recomendado

---

## 11.1 Tabla `users`

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  username VARCHAR(20) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);
```

---

## 11.2 Tabla `players`

```sql
CREATE TABLE players (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);
```

> Nota: en este sistema `players` representa la identidad jugable del usuario dentro del juego/ranking.

---

## 11.3 Tabla `matches`

```sql
CREATE TABLE matches (
  id UUID PRIMARY KEY,
  arena VARCHAR(100) NOT NULL,
  status VARCHAR(20) NOT NULL,
  started_at TIMESTAMP NULL,
  ended_at TIMESTAMP NULL,
  winner_player_id UUID NULL REFERENCES players(id),
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
```

Estados sugeridos:
- `CREATED`
- `COUNTDOWN`
- `STARTED`
- `FINISHED`
- `CANCELLED`

Para el MVP bastan:
- `CREATED`
- `STARTED`
- `FINISHED`

---

## 11.4 Tabla `match_players`

```sql
CREATE TABLE match_players (
  id UUID PRIMARY KEY,
  match_id UUID NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
  player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  UNIQUE(match_id, player_id)
);
```

---

## 11.5 Tabla `kills`

```sql
CREATE TABLE kills (
  id UUID PRIMARY KEY,
  match_id UUID NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
  killer_player_id UUID NOT NULL REFERENCES players(id),
  victim_player_id UUID NOT NULL REFERENCES players(id),
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
```

---

# 12. DTOs recomendados

---

## 12.1 Auth

### `RegisterRequestDto`
Campos:
- username
- password
- minecraftUuid
- nick

### `LoginRequestDto`
Campos:
- username
- password

### `AuthResponseDto`
Campos:
- success
- message
- data.userId
- data.playerId

---

## 12.2 Internal

### `CreateMatchRequestDto`
Campos:
- matchId
- arena
- players[]
- createdAt

### `StartMatchRequestDto`
Campos:
- matchId
- startedAt

### `RegisterKillRequestDto`
Campos:
- matchId
- killerPlayerId
- victimPlayerId
- createdAt

### `FinishMatchRequestDto`
Campos:
- matchId
- winnerPlayerId
- endedAt

---

## 12.3 Common

### `ApiSuccessResponseDto`
Campos:
- success
- message
- data

### `ApiErrorResponseDto`
Campos:
- success
- message
- errorCode
- details

---

# 13. Reglas de implementación por módulo

---

# 13.1 AuthController / AuthService

## Register
- validar DTO
- comprobar si existe username
- hashear password
- crear usuario
- crear player
- devolver IDs

## Login
- validar DTO
- buscar usuario
- comparar password hash
- obtener player
- devolver IDs

---

# 13.2 InternalController / MatchService

## Create
- validar DTO
- comprobar que `matchId` no existe
- comprobar existencia de players
- crear match
- crear match_players

## Start
- validar DTO
- comprobar match
- comprobar estado válido
- actualizar estado y fecha

## Kill
- validar DTO
- comprobar match
- comprobar killer/victim dentro de la partida
- registrar kill

## Finish
- validar DTO
- comprobar match
- comprobar winner pertenece a la partida
- actualizar ganador, estado y fecha final

---

# 14. Reglas de validación importantes

## Register
- username único
- password no vacía
- nick no vacío

## Login
- usuario debe existir
- password correcta

## Create Match
- exactamente 4 players
- no repetir playerId
- todos deben existir

## Kill
- killer y victim diferentes
- ambos pertenecen a la partida

## Finish
- winner pertenece a la partida

---

# 15. Reglas de logging

El backend debe registrar logs claros para:

- registro exitoso
- login exitoso
- login fallido
- match creado
- match iniciado
- kill registrada
- match finalizado
- error interno
- token interno inválido

---

# 16. Orden recomendado de implementación

## Fase 1
- config
- db
- app express base
- middlewares
- health

## Fase 2
- auth routes
- auth controller
- auth service
- user + player repositories
- tablas users / players

## Fase 3
- internal routes
- internal auth middleware
- match controller
- match service
- tablas matches / match_players / kills

## Fase 4
- validaciones DTO
- manejo de errores consistente
- logs

## Fase 5
- pruebas manuales con Postman / curl
- pruebas reales desde el plugin

---

# 17. Resumen ejecutivo

Este backend debe ser:

- simple
- predecible
- alineado con el plugin
- limpio a nivel de arquitectura
- preparado para crecer después hacia frontend y estadísticas

La lógica del juego vive en Minecraft.  
La verdad de los datos vive en este backend.

Si el plugin dice:
- “se registró”
- “hizo login”
- “empezó partida”
- “hubo kill”
- “ganó X”

el backend debe validarlo y persistirlo correctamente.

---

# 18. Decisión final de arquitectura

La arquitectura oficial del backend para este proyecto será:

- **controller**
- **service**
- **repository**
- **dto**
- **config**
- **routes**
- **middlewares**

Esto proporciona orden, mantenibilidad y claridad suficiente para el MVP y para una futura ampliación con frontend y estadísticas avanzadas.
