/**
 * Rutas de autenticación (plugin)
 *
 * POST /api/v1/auth/register
 * POST /api/v1/auth/login
 *
 * No requieren Bearer token.
 * Usan validateDtoMiddleware para validar el body.
 */

import { Router } from 'express';
import { AuthController } from '../controllers/AuthController.js';
import { validateDtoMiddleware } from '../middlewares/validateDtoMiddleware.js';
import { validateRegisterRequest } from '../dtos/auth/RegisterRequestDto.js';
import { validateLoginRequest } from '../dtos/auth/LoginRequestDto.js';

export const router = Router();

// POST /api/v1/auth/register
router.post(
  '/register',
  validateDtoMiddleware(validateRegisterRequest),
  AuthController.register.bind(AuthController)
);

// POST /api/v1/auth/login
router.post(
  '/login',
  validateDtoMiddleware(validateLoginRequest),
  AuthController.login.bind(AuthController)
);
