/**
 * DTO para respuestas de error de la API
 *
 * Uso: formatear errores de forma consistente en el errorHandler middleware
 *
 * PASOS A IMPLEMENTAR:
 * 1. Usar en el middleware errorHandler.js
 * 2. Incluir errorCode si quieres que el cliente distinga tipos de error
 * 3. Incluir details solo en desarrollo (no exponer internals en producción)
 */

/**
 * @param {string} message - Mensaje de error
 * @param {string} [errorCode] - Código opcional (ej: "USER_EXISTS", "INVALID_CREDENTIALS")
 * @param {object} [details] - Detalles extra (solo desarrollo)
 * @returns {object}
 */
export function formatError(message, errorCode = null, details = null) {
  const response = {
    success: false,
    message,
  };
  if (errorCode) response.errorCode = errorCode;
  if (details) response.details = details;
  return response;
}
