/**
 * DTO para respuestas exitosas de la API
 *
 * Uso: envuelve cualquier dato en el formato estándar { success, message, data }
 *
 * PASOS A IMPLEMENTAR (si quieres personalizar):
 * 1. Usar esta función en los controllers al devolver respuestas exitosas
 * 2. Asegurarte de que message sea descriptivo para el frontend/plugin
 */

/**
 * @param {string} message - Mensaje descriptivo (ej: "User registered successfully")
 * @param {object} data - Datos a devolver (ej: { userId, playerId })
 * @returns {object} Respuesta estándar de éxito
 */
export function formatSuccess(message, data = null) {
  return {
    success: true,
    message,
    data,
  };
}
