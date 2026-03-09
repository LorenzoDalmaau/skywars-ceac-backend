# 📁 db

## ¿Para qué sirve esta carpeta?

Contiene los **scripts SQL** de la base de datos: esquema inicial, migraciones (si las usas) y seeds de prueba.

---

## Archivos

| Archivo | Descripción |
|---------|-------------|
| `init.sql` | Se ejecuta automáticamente al crear el contenedor Postgres por primera vez. Define las tablas: `users`, `players`, `matches`, `match_players`, `kills`. |

---

## Tablas del modelo

- **users**: id, username, password_hash, created_at, updated_at
- **players**: id, user_id (FK → users), nick, created_at, updated_at
- **matches**: id, arena, status, started_at, ended_at, winner_player_id, created_at
- **match_players**: id, match_id, player_id, created_at (UNIQUE match_id, player_id)
- **kills**: id, match_id, killer_player_id, victim_player_id, created_at

---

## Estados de match

- `CREATED` — partida creada, countdown o esperando
- `STARTED` — partida en juego
- `FINISHED` — partida terminada
- `CANCELLED` — partida cancelada (opcional)
