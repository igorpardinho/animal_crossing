import { app } from "./app";

const start = async () => {
  try {
    await app.listen({ port: 3000 });
    console.log("Servidor rodando na porta 3000");
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};
start();
