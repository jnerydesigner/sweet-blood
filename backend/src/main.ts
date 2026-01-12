import { NestFactory } from '@nestjs/core';
import { AppModule } from './infra/modules/app.module';
import { ConfigService } from '@nestjs/config';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = app.get(ConfigService);

  const port = config.get<number>('PORT') || 3333;

  const logger = new Logger('Bootstrap');

  await app.listen(port, () => {
    logger.log(`🚀 Server running on http://localhost:${port}`);
  });
}
bootstrap();
