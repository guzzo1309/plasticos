import "reflect-metadata";
import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import type { HealthResponse } from "@plasticos/contracts";

@Controller("api/v1/health")
class HealthController {
  @Get()
  health(): HealthResponse {
    return { status: "ok", service: "plasticos-backend" };
  }
}

@Module({ controllers: [HealthController] })
class AppModule {}

const app = await NestFactory.create(AppModule);
const allowedOrigins = (process.env.CORS_ORIGIN ?? "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim());
app.enableCors({ origin: allowedOrigins });
await app.listen(Number(process.env.PORT ?? 3002));
