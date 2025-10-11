import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { MaterialService } from "./material.service";
import z from "zod";

const materialService = new MaterialService();

const materialBaseSchema = z.object({
  name: z.string(),
  category: z.string(),
  quantity: z.number().default(0).optional(),
  imageUrl: z.string().optional(),
});
const paramsSchema = z.object({ id: z.coerce.number() });

export async function materialRoutes(app: FastifyInstance) {
  app.get("/", async (_, reply: FastifyReply) => {
    const materials = await materialService.getAll();
    return reply.status(200).send(materials);
  });

  app.get("/:id", async (request: FastifyRequest, reply: FastifyReply) => {
    const { id } = paramsSchema.parse(request.params);
    const material = await materialService.getById(id);
    return reply.status(200).send(material);
  });

  app.post("/", async (request: FastifyRequest, reply: FastifyReply) => {
    const data = materialBaseSchema.parse(request.body);
    const material = await materialService.create(data);
    return reply.status(201).send(material);
  });

  app.put("/:id", async (request: FastifyRequest, reply: FastifyReply) => {
    const { id } = paramsSchema.parse(request.params);

    const data = materialBaseSchema.parse(request.body);
    const material = await materialService.update(id, data);
    return reply.status(200).send(material);
  });

  app.delete("/:id", async (request: FastifyRequest, reply: FastifyReply) => {
    const { id } = paramsSchema.parse(request.params);

    await materialService.deleteById(id);
    return reply
      .status(200)
      .send({ message: "material deletado com sucesso!" });
  });
}
