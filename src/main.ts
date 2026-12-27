import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import type { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Solo se le cree la IP al proxy de la red interna de Docker.
  app.set('trust proxy', ['loopback', 'uniquelocal']);

  app.enableCors({
    origin: [
      process.env.FRONTEND_URL!,
      'http://localhost:5173', // para desarrollo
      'http://187.127.53.63', // sin slash final
      'http://187.127.53.63:80', // opcional, por si accedes con puerto
    ],
    credentials: true,
  });

  app.setGlobalPrefix('api');
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: false,
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
