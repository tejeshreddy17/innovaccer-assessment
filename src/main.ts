import { NestFactory } from '@nestjs/core';
import { INestApplication, Type } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  setupSwaggerUIForModule(app, 'All APIS', AppModule);

  await app.listen(process.env.PORT ?? 3000);
}

function setupSwaggerUIForModule(
  app: INestApplication,
  name: string,
  module: Type<unknown>,
) {
  const options = new DocumentBuilder()
    .setTitle(`${name} module`)
    .setDescription(`REST API for ${name} module`)
    .setVersion('3.0')
    .addTag(name)
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, options, {
    include: [module],
  });

  SwaggerModule.setup('api-docs/app', app, document, {
    explorer: true,
    customSiteTitle: name.toUpperCase(),
    swaggerOptions: {
      docExpansion: 'list',
      persistAuthorization: true,
      displayRequestDuration: true,
      filter: true,
    },
  });
}

await bootstrap();
