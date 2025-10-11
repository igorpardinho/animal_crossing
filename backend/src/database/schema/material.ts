import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const material = sqliteTable("materials", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  category: text("category").notNull(),
  quantity: integer("quantity").default(0).notNull(),
  imageUrl: text("image_url"),
});
