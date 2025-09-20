import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder } from '@nestjs/swagger/dist/document-builder';
import { SwaggerModule } from '@nestjs/swagger/dist/swagger-module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors(); // Enable CORS for frontend
  app.setGlobalPrefix('api');
   // 1. Конфигурация Swagger
  const config = new DocumentBuilder()
    .setTitle('Users API')           // название документации
    .setDescription('API для пользователей')
    .setVersion('1.0')
    .addTag('users')                 // теги для группировки
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('docs', app, document);
  await app.listen(process.env.PORT ?? 8000);
  
}
bootstrap();
