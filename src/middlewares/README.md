# 📁 middlewares

## ¿Para qué sirve esta carpeta?

Los **middlewares** son funciones que se ejecutan entre la recepción de la petición HTTP y la respuesta. Pueden:

- Validar el token de autenticación
- Validar el cuerpo de la petición (DTO)
- Registrar peticiones
- Manejar errores globalmente
- Responder 404 en rutas no encontradas

---

## Archivos que debes crear/mantener

| Archivo | Descripción | Cuándo se usa |
|---------|-------------|---------------|
| `internalAuthMiddleware.js` | Valida Bearer token del plugin | En todas las rutas `/internal/*` |
| `validateDtoMiddleware.js` | Valida req.body con un DTO | En rutas que reciben JSON (register, login, create match, etc.) |
| `errorHandler.js` | Centraliza errores y responde 500/400 | Siempre al final de la cadena |
| `notFound.js` | Responde 404 para rutas inexistentes | Siempre antes del errorHandler |
| `requestLoggerMiddleware.js` | (Opcional) Registra peticiones importantes | En desarrollo/debug |

---

## Orden de ejecución típico

1. Express recibe la petición
2. `internalAuthMiddleware` (solo en rutas internas)
3. `validateDtoMiddleware` (si la ruta requiere validación)
4. Controller → Service → Repository
5. Si hay error no capturado → `errorHandler`
6. Si no coincide ninguna ruta → `notFound` → `errorHandler`

---

## internalAuthMiddleware

- Lee el header `Authorization: Bearer <token>`.
- Compara el token con `PLUGIN_INTERNAL_TOKEN` de env.
- Si no coincide o falta → `401 Unauthorized`.

---

## validateDtoMiddleware

- Recibe una función validadora (ej: `validateRegisterRequest`).
- Ejecuta la validación sobre `req.body`.
- Si falla → `400 Bad Request` con detalles.
