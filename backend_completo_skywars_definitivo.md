# Documento definitivo del Backend
## Proyecto SkyWars CEAC — Node.js + Express + PostgreSQL + Docker
## Definición completa de responsabilidades, arquitectura, API interna para plugin y API pública para frontend

---

# 1. Objetivo general del backend

El backend será el **centro de datos del sistema**.

Su función será recibir información desde el plugin de Minecraft, almacenarla en PostgreSQL y exponerla después a la página web para mostrar:

- ranking de jugadores
- historial de partidas
- detalle de partidas
- estadísticas individuales
- métricas generales del sistema

El backend **no ejecuta la lógica del juego**.  
La lógica del juego vive en el plugin.

El backend:

- valida
- persiste
- consulta
- responde

---

# 2. Rol del backend dentro de la arquitectura

La arquitectura global del proyecto es:

- **Minecraft Paper** → ejecuta el servidor
- **Plugin Java** → controla la lógica de partida
- **Backend Node + Express** → persiste y expone datos
- **PostgreSQL** → almacena la información
- **Frontend React** → visualiza la información
- **Docker** → empaqueta todo el sistema

Flujo principal:

1. jugador entra al servidor
2. se registra o hace login
3. el plugin llama al backend
4. el backend crea usuario / autentica usuario
5. el plugin crea partida
6. el plugin notifica inicio
7. el plugin registra kills
8. el plugin notifica ganador
9. el backend guarda todo
10. el frontend consulta ranking, historial y estadísticas

---

# 3. Objetivo funcional del backend en el MVP

El backend debe cubrir dos grandes bloques:

## A. API interna para el plugin
Endpoints privados, protegidos con Bearer Token, que permiten:

- registrar usuarios
- iniciar sesión
- comprobar salud del backend
- crear partidas
- iniciar partidas
- registrar kills
- finalizar partidas

## B. API pública para la web
Endpoints públicos de lectura para que el frontend pueda mostrar:

- ranking de jugadores
- listado de partidas
- detalle de partida
- estadísticas por jugador
- resumen general

---

# 4. Principios de diseño

## 4.1 El backend no decide la partida
El backend nunca debe decidir:

- quién gana
- quién muere
- cuándo empieza una partida
- quién entra en una arena

Todo eso lo decide el plugin.

El backend solo recibe eventos del plugin y los persiste.

## 4.2 La identidad real del jugador es interna
En este proyecto, el `minecraftUuid` no representa de forma fiable al jugador real porque los jugadores jugarán desde PCs compartidos en el stand.

Por tanto:

- `minecraftUuid` = contexto técnico / conexión
- `userId` = cuenta del sistema
- `playerId` = identidad jugable del sistema

Las estadísticas siempre se relacionan con `playerId`.

## 4.3 El backend debe ser simple y estable
Para el MVP, interesa más:

- claridad
- previsibilidad
- consistencia

que una arquitectura excesivamente compleja.

---

# 5. Stack tecnológico

- **Runtime:** Node.js
- **Framework:** Express.js
- **Base de datos:** PostgreSQL
- **Contenedorización:** Docker
- **Orquestación local:** Docker Compose
- **Formato de datos:** JSON
- **Autenticación interna plugin → backend:** Bearer Token
- **Arquitectura interna:** controller / service / repository / dto / config / routes / middlewares

---

# 6. Arquitectura interna del backend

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
    public.routes.js

  controllers/
    AuthController.js
    InternalController.js
    PublicController.js
    HealthController.js

  services/
    AuthService.js
    MatchService.js
    StatsService.js
    PublicQueryService.js
    HealthService.js

  repositories/
    UserRepository.js
    PlayerRepository.js
    MatchRepository.js
    MatchPlayerRepository.js
    KillRepository.js
    StatsRepository.js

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
    public/
      RankingResponseDto.js
      MatchListResponseDto.js
      MatchDetailResponseDto.js
      PlayerStatsResponseDto.js
      DashboardSummaryResponseDto.js
    common/
      ApiSuccessResponseDto.js
      ApiErrorResponseDto.js

  middlewares/
    internalAuthMiddleware.js
    validateDtoMiddleware.js
    errorHandlerMiddleware.js
    notFoundMiddleware.js
    requestLoggerMiddleware.js

  utils/
    logger.js
    uuid.js
    time.js
    hash.js
```

---

# 7. Responsabilidad por capas

## 7.1 Controllers

### `AuthController`
Gestiona el registro y login desde el plugin.

### `InternalController`
Gestiona eventos internos de partida enviados por el plugin.

### `PublicController`
Gestiona consultas del frontend.

### `HealthController`
Gestiona health checks.

---

## 7.2 Services

### `AuthService`
Lógica de registro y autenticación.

### `MatchService`
Lógica de persistencia de partidas, participantes, kills y ganador.

### `StatsService`
Lógica para actualizar o calcular estadísticas agregadas.

### `PublicQueryService`
Lógica de lectura para ranking, historial y estadísticas.

### `HealthService`
Comprobación de estado del servicio.

---

## 7.3 Repositories

### `UserRepository`
Acceso a `users`.

### `PlayerRepository`
Acceso a `players`.

### `MatchRepository`
Acceso a `matches`.

### `MatchPlayerRepository`
Acceso a `match_players`.

### `KillRepository`
Acceso a `kills`.

### `StatsRepository`
Acceso a estadísticas agregadas si decidís materializarlas.

---

## 7.4 DTOs
Sirven para definir:

- estructura esperada del request
- validaciones mínimas
- formato estándar de la respuesta

---

## 7.5 Middlewares

### `internalAuthMiddleware`
Valida el token interno del plugin.

### `validateDtoMiddleware`
Valida JSON de entrada.

### `errorHandlerMiddleware`
Centraliza errores.

### `notFoundMiddleware`
Responde en rutas inexistentes.

### `requestLoggerMiddleware`
Registra peticiones importantes.

---

# 8. Seguridad del backend

## 8.1 Endpoints internos protegidos
Todos los endpoints internos del plugin deben requerir:

```http
Authorization: Bearer <PLUGIN_INTERNAL_TOKEN>
Content-Type: application/json
```

Si el token es inválido:

- `401 Unauthorized`

## 8.2 Endpoints públicos del frontend
Para el MVP, los endpoints públicos de lectura pueden ir sin autenticación.

Más adelante podéis añadir:
- rate limiting
- cache
- autenticación admin
- panel privado

---

# 9. Convención de IDs

Se fija desde ahora:

- `userId` → UUID string
- `playerId` → UUID string
- `matchId` → UUID string
- `killId` → UUID string

No se usarán IDs autoincrementales como identificadores públicos.

---

# 10. Contrato API interno para el plugin

---

# 10.1 Auth

## POST `/api/v1/auth/register`

Registra un usuario desde el plugin.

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

### Comportamiento
- crea usuario
- crea `player`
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

Autentica un usuario desde el plugin.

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

### Comportamiento
- valida credenciales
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

# 10.2 Health interno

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

# 10.3 Partidas internas

## POST `/api/v1/internal/matches/create`

Crea una partida y registra a sus 4 participantes.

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
- `matchId`: obligatorio
- `arena`: obligatorio
- `players`: array de exactamente 4 elementos
- no se permiten `playerId` repetidos
- todos los `playerId` deben existir
- `createdAt`: obligatorio

### Comportamiento
- crea partida en estado `CREATED`
- crea relaciones en `match_players`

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
Algún player no existe

### Response 409
La partida ya existe

### Response 500
Error interno

---

## POST `/api/v1/internal/matches/start`

Marca el inicio real de una partida.

### Request

```json
{
  "matchId": "uuid-match",
  "startedAt": 1731168010000
}
```

### Comportamiento
- actualiza estado a `STARTED`
- guarda `started_at`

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

### Response 400 / 401 / 404 / 409 / 500

---

## POST `/api/v1/internal/matches/kill`

Registra una kill.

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
- killer ≠ victim
- ambos pertenecen a la partida

### Comportamiento
- inserta una fila en `kills`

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

### Response 400 / 401 / 404 / 409 / 500

---

## POST `/api/v1/internal/matches/finish`

Finaliza una partida y registra ganador.

### Request

```json
{
  "matchId": "uuid-match",
  "winnerPlayerId": "uuid-player-1",
  "endedAt": 1731168050000
}
```

### Validaciones
- el ganador debe pertenecer a la partida

### Comportamiento
- actualiza estado a `FINISHED`
- guarda `winner_player_id`
- guarda `ended_at`
- opcionalmente actualiza estadísticas agregadas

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

### Response 400 / 401 / 404 / 409 / 500

---

# 11. Política de errores acordada con el plugin

## Si falla `register` o `login`
- el plugin no autentica

## Si falla `matches/create`
- el plugin no inicia countdown

## Si falla `matches/start`
- el plugin cancela la partida

## Si falla `matches/kill`
- el plugin continúa la partida y solo loguea

## Si falla `matches/finish`
- el plugin cierra la partida igualmente y solo loguea el fallo

---

# 12. API pública para el frontend

Estos endpoints los consumirá la web en React.

---

# 12.1 GET `/api/v1/public/ranking`

Devuelve ranking general de jugadores.

### Objetivo
Mostrar una tabla tipo:

- jugador
- wins
- kills
- deaths
- matches played

### Response 200

```json
{
  "success": true,
  "message": "Ranking fetched successfully",
  "data": [
    {
      "playerId": "uuid-player-1",
      "username": "pepe",
      "wins": 5,
      "kills": 12,
      "deaths": 3,
      "matchesPlayed": 8
    }
  ]
}
```

### Orden recomendado
- más victorias
- en empate, más kills

---

# 12.2 GET `/api/v1/public/matches`

Devuelve historial de partidas.

### Query params opcionales
- `page`
- `limit`

### Response 200

```json
{
  "success": true,
  "message": "Matches fetched successfully",
  "data": {
    "items": [
      {
        "matchId": "uuid-match",
        "arena": "pokemon_arena",
        "status": "FINISHED",
        "winnerPlayerId": "uuid-player-1",
        "winnerUsername": "pepe",
        "startedAt": "2026-03-09T12:00:00.000Z",
        "endedAt": "2026-03-09T12:05:00.000Z"
      }
    ],
    "page": 1,
    "limit": 10,
    "total": 35
  }
}
```

---

# 12.3 GET `/api/v1/public/matches/:matchId`

Devuelve detalle de una partida.

### Response 200

```json
{
  "success": true,
  "message": "Match detail fetched successfully",
  "data": {
    "matchId": "uuid-match",
    "arena": "pokemon_arena",
    "status": "FINISHED",
    "winnerPlayerId": "uuid-player-1",
    "winnerUsername": "pepe",
    "startedAt": "2026-03-09T12:00:00.000Z",
    "endedAt": "2026-03-09T12:05:00.000Z",
    "players": [
      {
        "playerId": "uuid-player-1",
        "username": "pepe"
      },
      {
        "playerId": "uuid-player-2",
        "username": "laura"
      }
    ],
    "kills": [
      {
        "killerPlayerId": "uuid-player-1",
        "killerUsername": "pepe",
        "victimPlayerId": "uuid-player-2",
        "victimUsername": "laura",
        "createdAt": "2026-03-09T12:02:00.000Z"
      }
    ]
  }
}
```

### Response 404
Partida no encontrada

---

# 12.4 GET `/api/v1/public/players/:playerId/stats`

Devuelve estadísticas individuales de un jugador.

### Response 200

```json
{
  "success": true,
  "message": "Player stats fetched successfully",
  "data": {
    "playerId": "uuid-player-1",
    "username": "pepe",
    "wins": 5,
    "kills": 12,
    "deaths": 3,
    "matchesPlayed": 8,
    "winRate": 62.5,
    "kdRatio": 4.0
  }
}
```

### Response 404
Jugador no encontrado

---

# 12.5 GET `/api/v1/public/players/:playerId/matches`

Devuelve historial de partidas de un jugador.

### Response 200

```json
{
  "success": true,
  "message": "Player matches fetched successfully",
  "data": [
    {
      "matchId": "uuid-match",
      "arena": "pokemon_arena",
      "result": "WIN",
      "kills": 3,
      "startedAt": "2026-03-09T12:00:00.000Z",
      "endedAt": "2026-03-09T12:05:00.000Z"
    }
  ]
}
```

---

# 12.6 GET `/api/v1/public/dashboard/summary`

Devuelve resumen general para la home de la web.

### Objetivo
Mostrar:
- total de partidas
- total de jugadores
- total de kills
- últimas partidas

### Response 200

```json
{
  "success": true,
  "message": "Dashboard summary fetched successfully",
  "data": {
    "totalMatches": 120,
    "totalPlayers": 48,
    "totalKills": 230,
    "latestMatches": [
      {
        "matchId": "uuid-match",
        "winnerUsername": "pepe",
        "endedAt": "2026-03-09T12:05:00.000Z"
      }
    ]
  }
}
```

---

# 13. Modelo de base de datos

---

## 13.1 Tabla `users`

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

## 13.2 Tabla `players`

```sql
CREATE TABLE players (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);
```

---

## 13.3 Tabla `matches`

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

Estados recomendados:
- `CREATED`
- `STARTED`
- `FINISHED`
- `CANCELLED`

---

## 13.4 Tabla `match_players`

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

## 13.5 Tabla `kills`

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

# 14. Consultas de estadísticas

Para el MVP, las estadísticas pueden calcularse por consulta.

## Ranking
A partir de:
- `matches`
- `kills`
- `match_players`

## Estadísticas por jugador
Se pueden calcular:
- wins
- kills
- deaths
- matches played

Más adelante, si necesitáis rendimiento, podéis añadir una tabla materializada:

```sql
player_stats
```

pero para el MVP no es obligatoria.

---

# 15. Docker del backend

El backend debe tener su propio `Dockerfile`.

## Ejemplo recomendado

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "run", "start"]
```

Si usáis desarrollo:

```dockerfile
CMD ["npm", "run", "dev"]
```

---

# 16. Docker de PostgreSQL

PostgreSQL irá en un contenedor aparte, con volumen persistente.

No debe exponerse públicamente salvo que lo necesitéis para debug local.

---

# 17. Docker Compose del sistema backend + db

Ejemplo recomendado:

```yaml
version: "3.9"

services:
  backend:
    build: ./backend
    container_name: skywars-backend
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      NODE_ENV: development
      PORT: 3000
      DB_HOST: postgres
      DB_PORT: 5432
      DB_NAME: skywars
      DB_USER: skywars_user
      DB_PASSWORD: skywars_pass
      PLUGIN_INTERNAL_TOKEN: secret_plugin_token
    depends_on:
      - postgres
    volumes:
      - ./backend:/app
      - /app/node_modules

  postgres:
    image: postgres:16
    container_name: skywars-postgres
    restart: unless-stopped
    environment:
      POSTGRES_DB: skywars
      POSTGRES_USER: skywars_user
      POSTGRES_PASSWORD: skywars_pass
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

---

# 18. Variables de entorno recomendadas

Archivo `.env` del backend:

```env
NODE_ENV=development
PORT=3000

DB_HOST=postgres
DB_PORT=5432
DB_NAME=skywars
DB_USER=skywars_user
DB_PASSWORD=skywars_pass

PLUGIN_INTERNAL_TOKEN=secret_plugin_token
APP_NAME=skywars-backend
APP_VERSION=1.0.0
```

---

# 19. Flujo completo del backend

## Flujo plugin
1. `/register`
2. `/login`
3. `/internal/health`
4. `/internal/matches/create`
5. `/internal/matches/start`
6. `/internal/matches/kill`
7. `/internal/matches/finish`

## Flujo frontend
1. `/public/dashboard/summary`
2. `/public/ranking`
3. `/public/matches`
4. `/public/matches/:matchId`
5. `/public/players/:playerId/stats`
6. `/public/players/:playerId/matches`

---

# 20. Logging

El backend debe registrar:

- registro correcto
- registro fallido
- login correcto
- login fallido
- health checks
- creación de partidas
- inicios de partida
- kills
- finalizaciones
- token inválido
- errores internos

---

# 21. Orden recomendado de implementación

## Fase 1
- configuración
- Express base
- conexión PostgreSQL
- Docker
- health

## Fase 2
- auth
- tablas `users` y `players`

## Fase 3
- matches internos
- tablas `matches`, `match_players`, `kills`

## Fase 4
- endpoints públicos
- ranking
- historial
- detalle

## Fase 5
- logs
- validaciones
- endurecimiento de errores
- pruebas reales desde el plugin

---

# 22. Criterios de aceptación del backend

Se considerará terminado el backend MVP cuando:

1. el plugin pueda registrar usuarios
2. el plugin pueda autenticar usuarios
3. el plugin pueda comprobar el health
4. el plugin pueda crear partidas
5. el plugin pueda iniciar partidas
6. el plugin pueda registrar kills
7. el plugin pueda finalizar partidas
8. PostgreSQL almacene correctamente users, players, matches, match_players y kills
9. el frontend pueda consultar ranking
10. el frontend pueda consultar historial de partidas
11. el frontend pueda consultar detalle de partida
12. el backend funcione correctamente dentro de Docker

---

# 23. Resumen ejecutivo final

Este backend contendrá de principio a fin:

- autenticación de usuarios para el plugin
- API interna protegida para eventos del plugin
- persistencia en PostgreSQL
- API pública de lectura para la web
- arquitectura limpia con controller / service / repository / dto / config / routes / middlewares
- dockerización completa del backend y PostgreSQL

La lógica del juego vive en Minecraft.  
La verdad de los datos vive en este backend.  
La visualización vive en la web.

Ese es el reparto correcto.
