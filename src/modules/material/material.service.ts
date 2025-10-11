import { eq } from "drizzle-orm";
import { db } from "../../database/drizzle";
import { material } from "../../database/schema/material";
import { NotFoundError } from "../../errors/app.errors";

export type Material = typeof material.$inferSelect;
export type NewMaterial = typeof material.$inferInsert;

export class MaterialService {
  constructor(private readonly database = db) {}

  public async getAll(): Promise<Material[]> {
    return await this.database.select().from(material);
  }

  public async getById(id: number): Promise<Material> {
    const [result] = await this.database
      .select()
      .from(material)
      .where(eq(material.id, id));

    if (!result) {
      throw new NotFoundError("Material não encontrado!");
    }

    return result;
  }

  public async create(data: NewMaterial): Promise<Material> {
    const [result] = await this.database
      .insert(material)
      .values(data)
      .returning();
    return result;
  }

  public async update(
    id: number,
    data: Partial<NewMaterial>
  ): Promise<Material> {
    const [updated] = await this.database
      .update(material)
      .set(data)
      .where(eq(material.id, id))
      .returning();
    if (!updated) {
      throw new NotFoundError("Material não encontrado!");
    }
    return updated;
  }

  public async deleteById(id: number): Promise<void> {
    const result = await this.database
      .delete(material)
      .where(eq(material.id, id))
      .run();
    if (result.changes === 0) {
      throw new NotFoundError("Material não encontrado!");
    }
  }
}
