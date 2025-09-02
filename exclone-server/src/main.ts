import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { Request, Response } from 'express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Serve static files
  app.useStaticAssets(join(__dirname, '..', '..', 'frontend', 'dist'));
  app.setBaseViewsDir(join(__dirname, '..', '..', 'frontend', 'dist'));
  // Catch-all route → trả index.html
  app.use((req: Request, res: Response) => {
    res.sendFile(join(__dirname, '..', '..', 'frontend', 'dist', 'index.html'));
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
