import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    const configService = app.get(ConfigService);

    // Enable CORS for frontend
    app.enableCors({
        origin: configService.get('FRONTEND_URL'),
        credentials: true,
    });

    const port = configService.get('PORT') || 3001;
    await app.listen(port);

    console.log(`🚀 Server running on http://localhost:${port}`);
}

bootstrap();
