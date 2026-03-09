# 📁 dtos/auth

## ¿Para qué sirve esta carpeta?
Contiene los DTOs (Data Transfer Objects) para las peticiones y respuestas relacionadas con la autenticación (registro y login).
Sirven para definir la estructura esperada y validar los datos antes de que lleguen al controlador o servicio.

## Archivos
- `RegisterRequestDto.js`: Valida el payload para registrar un nuevo jugador.
- `LoginRequestDto.js`: Valida el payload para iniciar sesión.
- `AuthResponseDto.js`: (Opcional, puede usar `ApiSuccessResponseDto`) Formato de respuesta para login/registro.
