import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const tbSpot = pgTable("tb_spot", {
  id: integer("spot_id").primaryKey(),
  name: varchar("spot_name", { length: 200 }).notNull(),
  category: varchar("category", { length: 30 }).notNull(),
  description: text("description").notNull(),
  summary: varchar("summary", { length: 300 }).notNull(),
  regionCode: varchar("region_code", { length: 50 }).notNull(),
  address: varchar("address", { length: 300 }).notNull(),
  latitude: real("latitude").notNull(),
  longitude: real("longitude").notNull(),
  isIndoor: varchar("is_indoor", { length: 1 }).notNull().default('N'),
  activityLevel: varchar("activity_level", { length: 10 }).notNull(),
  ratingAvg: real("rating_avg").notNull(),
  price: integer("price").notNull().default(0),
  image: varchar("image_url", { length: 500 }).notNull(),
  productId: varchar("product_id", { length: 100 })
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type TbSpot = typeof tbSpot.$inferSelect;
