import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });

  
  const config = new DocumentBuilder()
    .setTitle('Friend Campus APIs')
    .setDescription('API documentation for Friend Campus project')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  // const swaggerOptions: SwaggerCustomOptions = {
  //   swaggerOptions: {
  //     persistAuthorization: true,
  //   },
  // };
  SwaggerModule.setup('api', app, document);

  const configservice = app.get(ConfigService);
  await app.listen(configservice.get('server.port') || 3001);
  console.log(`Application is running on: ${await app.getUrl()}/api`);
}
bootstrap();
