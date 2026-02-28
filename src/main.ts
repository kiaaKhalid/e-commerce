import { NestFactory, Reflector } from '@nestjs/core';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import * as helmet from 'helmet';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1. Sécurité : headers HTTP sécurisés
  app.use((helmet as unknown as { default: () => unknown }).default());

  // 2. Gestion des CORS
  app.enableCors({
    origin: process.env.ALLOWED_ORIGINS?.split(',') ?? [
      'http://localhost:3000',
    ],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // 3. Validation globale des données entrantes (DTOs)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // 4. Filtre global — réponses d'erreur standardisées
  app.useGlobalFilters(new HttpExceptionFilter());

  // 5. Intercepteur global — active @Exclude() sur les entités
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

  // 6. Préfixe global pour l'API
  app.setGlobalPrefix('api/v1');

  await app.listen(process.env.PORT ?? 3000);
}

// NOSONAR: top-level await unavailable — CommonJS module (no "type":"module" in package.json)
void bootstrap(); // NOSONAR
