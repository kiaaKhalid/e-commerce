import * as Joi from 'joi';

export const envValidationSchema = Joi.object({
  // ── Serveur ───────────────────────────────────────────────────────────────
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),
  PORT: Joi.number().port().default(3000),

  // ── Base de données ───────────────────────────────────────────────────────
  DATABASE_URL: Joi.string().uri().required().messages({
    'string.uri': 'DATABASE_URL must be a valid PostgreSQL connection URI',
    'any.required': 'DATABASE_URL is required',
  }),

  // ── Authentification ──────────────────────────────────────────────────────
  JWT_SECRET: Joi.string().min(32).required().messages({
    'string.min': 'JWT_SECRET must be at least 32 characters for security',
    'any.required': 'JWT_SECRET is required',
  }),
  JWT_EXPIRATION: Joi.string()
    .pattern(/^\d+[smhd]$/)
    .default('7d')
    .messages({
      'string.pattern.base':
        'JWT_EXPIRATION must follow the format: 60s, 15m, 1h, 7d',
    }),

  // ── CORS ──────────────────────────────────────────────────────────────────
  ALLOWED_ORIGINS: Joi.string().default('http://localhost:3000'),
});
