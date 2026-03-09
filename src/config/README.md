# 📁 config

## ¿Para qué sirve esta carpeta?

Aquí va toda la **configuración** de la aplicación: variables de entorno, conexión a la base de datos y reglas de autenticación. Es el lugar donde centralizas todo lo que puede cambiar según el entorno (desarrollo, producción, tests).

---

## Archivos que debes crear/mantener

| Archivo | Descripción | Contenido principal |
|---------|-------------|----------------------|
| `env.js` | Variables de entorno | Lee `.env`, define `PORT`, `POSTGRES_*`, `PLUGIN_INTERNAL_TOKEN`, etc. |
| `database.js` | Conexión a PostgreSQL | Crea el `Pool` de `pg` y exporta `testDatabaseConnection()` |
| `auth.js` | Configuración de auth | Constante del token interno del plugin, validación |

---

## Qué aporta cada archivo

- **env.js**: Un solo lugar para leer `process.env` y exigir que existan variables obligatorias.
- **database.js**: Una única conexión a la BD reutilizada por todos los repositories.
- **auth.js**: Lugar donde se define y valida el token que usa el plugin para llamar a la API interna.

---

## Orden recomendado de lectura

1. `env.js` — entender qué variables usa el backend
2. `database.js` — ver cómo se conecta a Postgres
3. `auth.js` — ver cómo se protegen los endpoints internos
