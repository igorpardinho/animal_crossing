import fastify from "fastify";
import { AppError } from "./errors/app.errors";
import { materialRoutes } from "./modules/material/material.routes";
import { ZodError } from "zod";
import cors from "@fastify/cors"
export const app = fastify({
  logger: {
    level: "info",
    transport: {
      target: "pino-pretty",
      options: {
        colorize: true,
        translateTime: "HH:MM:ss",
        ignore: "pid,hostname",
      },
    },
  },
});

app.register(cors,{origin:"http://localhost:3000"})

app.setErrorHandler((error, request, reply) => {
  app.log.error(
    {
      method: request.method,
      url: request.url,
      body: request.body,
      error: error.message,
      stack: error.stack,
    },
    "request failed"
  );
  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({ error: error.message });
  }
  if (error instanceof ZodError) {
    const errors = error.issues.map((e) => ({
      field: e.path.join("."),
      message: e.message,
    }));
    return reply.status(400).send({ errors });
  }
  return reply.status(500).send({ error: "Erro interno do servidor" });
});

app.register(materialRoutes, { prefix: "/materials" });
