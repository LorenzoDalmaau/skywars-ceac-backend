# 📁 utils

## ¿Para qué sirve esta carpeta?

Funciones **auxiliares reutilizables** en todo el backend: logging, generación de UUIDs, hashing de contraseñas, formateo de fechas, etc.

---

## Archivos que debes crear/mantener

| Archivo | Descripción | Funciones |
|---------|-------------|-----------|
| `logger.js` | Logging estructurado | `info`, `warn`, `error` |
| `uuid.js` | Generación de UUIDs | `generateUuid()` |
| `hash.js` | Hash de contraseñas | `hashPassword`, `comparePassword` (usando bcrypt) |
| `time.js` | Utilidades de tiempo | `timestampToDate`, `dateToTimestamp` (opcional) |

---

## Uso típico

- **logger**: En services y controllers para registrar operaciones y errores.
- **uuid**: Para generar `id` al crear users, players, matches, kills.
- **hash**: En AuthService para registrar (hash) y validar login (compare).
- **time**: Si el plugin envía timestamps en ms y la BD usa timestamps; convertir entre ambos.
