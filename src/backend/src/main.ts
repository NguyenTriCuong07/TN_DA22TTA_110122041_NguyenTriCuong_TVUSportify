import { BadRequestException, ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { json, urlencoded } from "express";
import { AppModule } from "./app.module";

async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    app.use(json({ limit: "8mb" }));
    app.use(urlencoded({ extended: true, limit: "8mb" }));
    app.setGlobalPrefix("api");
    app.enableCors({
        origin: true,
        credentials: true,
    });
    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true,
            exceptionFactory: () => new BadRequestException("Dữ liệu gửi lên không hợp lệ"),
        })
    );

    const port = Number(process.env.PORT) || 3000;
    await app.listen(port, "0.0.0.0");
}

bootstrap();
