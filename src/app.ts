import fastify from "fastify";
import { AppError } from "./errors/app.errors";
import { materialRoutes } from "./modules/material/material.routes";

export const app = fastify({logger:true});

app.setErrorHandler((error, _, reply) => {
  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({ error: error.message });
  }
  return reply.status(500).send({ error: "Erro interno do servidor" });
});

app.register(materialRoutes, { prefix: "/materials" });
