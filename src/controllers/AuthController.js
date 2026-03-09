/**
 * Controller de autenticación
 *
 * Endpoints: POST /auth/register, POST /auth/login
 * Recibe req.body, valida DTO, llama a AuthService, devuelve respuesta estándar.
 *
 * PASOS A IMPLEMENTAR:
 * 1. register: validar body → AuthService.register → formatSuccess
 * 2. login: validar body → AuthService.login → formatSuccess
 * 3. Manejar errores USER_EXISTS (409), USER_NOT_FOUND (404), INVALID_CREDENTIALS (401)
 */

import { AuthService } from '../services/AuthService.js';
import { formatSuccess } from '../dtos/common/ApiSuccessResponseDto.js';
import { validateRegisterRequest } from '../dtos/auth/RegisterRequestDto.js';
import { validateLoginRequest } from '../dtos/auth/LoginRequestDto.js';

export const AuthController = {
  async register(req, res, next) {
    try {
      // TODO: 1. Validar body
      // const validation = validateRegisterRequest(req.body);
      // if (!validation.valid) return res.status(400).json({ success: false, message: validation.errors.join(', ') });

      // TODO: 2. Llamar al service
      const result = await AuthService.register(req.body);

      // TODO: 3. Responder con formato estándar
      return res.status(200).json(formatSuccess('User registered successfully', result));
    } catch (error) {
      if (error.message === 'USER_EXISTS') {
        return res.status(409).json({ success: false, message: 'User already exists' });
      }
      next(error);
    }
  },

  async login(req, res, next) {
    try {
      // TODO: 1. Validar body
      // const validation = validateLoginRequest(req.body);
      // if (!validation.valid) return res.status(400).json({ success: false, message: validation.errors.join(', ') });

      // TODO: 2. Llamar al service
      const result = await AuthService.login(req.body);

      return res.status(200).json(formatSuccess('Login successful', result));
    } catch (error) {
      if (error.message === 'USER_NOT_FOUND') {
        return res.status(404).json({ success: false, message: 'User not found' });
      }
      if (error.message === 'INVALID_CREDENTIALS') {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
      }
      next(error);
    }
  },
};
