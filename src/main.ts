import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle("To-Do API")
    .setDescription("Minha primeira API em NESTJS")
    .setVersion("1.0.0")
    .setContact("Gustavo Morais", "https://google.com", "gustavo.morais@teste.com")
    .addBearerAuth()
    .build()

  const documentFactory = () => SwaggerModule.createDocument(app, config);

  SwaggerModule.setup("/docs", app, documentFactory)
  console.log("http://localhost:3000/docs")

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true
  }))
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
