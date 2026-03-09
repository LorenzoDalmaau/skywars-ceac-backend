/**
 * Middleware genérico para validar req.body con una función validadora
 *
 * Uso: validateDtoMiddleware(validateRegisterRequest)
 * Si la validación falla → 400 con los errores
 *
 * PASOS A IMPLEMENTAR:
 * 1. El middleware recibe la función validadora como argumento
 * 2. Ejecuta validador(req.body)
 * 3. Si !valid → res.status(400).json({ success: false, message: errors.join(', ') })
 * 4. Si valid → next()
 */

/**
 * @param {(body: object) => { valid: boolean, errors?: string[] }} validateFn
 */
export function validateDtoMiddleware(validateFn) {
  return (req, res, next) => {
    const result = validateFn(req.body);

    if (!result.valid) {
      return res.status(400).json({
        success: false,
        message: result.errors?.join(', ') || 'Validation failed',
      });
    }

    next();
  };
}
