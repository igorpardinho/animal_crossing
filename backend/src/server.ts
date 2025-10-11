import { app } from "./app";

const start = async () => {
  try {
    await app.listen({ port: 8080 });
    console.log("Servidor rodando na porta 8080");
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};
start();
