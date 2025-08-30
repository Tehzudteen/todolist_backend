import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

   app.useGlobalPipes(new ValidationPipe({
    whitelist: true,              // เก็บเฉพาะฟิลด์ที่มีตัวตรวจสอบ
    forbidNonWhitelisted: true,   // ฟิลด์อื่น ๆ จะ error 400
    transform: true,              // แปลงชนิดตาม DTO
    transformOptions: { enableImplicitConversion: true },
  }))

  const config = new DocumentBuilder()
    .setTitle('TodoList API')
    .setDescription('api for a simple todo list application')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT || 3000);
  console.log(`Server running on http://localhost:${process.env.PORT || 3000}`);
} 
bootstrap();
