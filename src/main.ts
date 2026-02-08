import { cleanupOpenApiDoc } from 'nestjs-zod';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from 'nestjs-pino';
import { ConfigService } from '@nestjs/config';
import { EnvironmentConfig } from './config/env';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const openApiDoc = SwaggerModule.createDocument(
    app,
    new DocumentBuilder()
      .setTitle('TaskMaster API')
      .setDescription('API de gestion de tâches avec authentification JWT')
      .setVersion('1.0')
      .addBearerAuth()
      .build(),
  );

  SwaggerModule.setup('api', app, cleanupOpenApiDoc(openApiDoc));
  app.useLogger(app.get(Logger));
  const configService = app.get(ConfigService<EnvironmentConfig, true>);
  await app.listen(configService.get('APP_API_PORT'));
}

bootstrap();
