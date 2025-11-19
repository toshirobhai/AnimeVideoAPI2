import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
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

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Anime Video Schema (in-memory only, not using database)
export const animeVideoSchema = z.object({
  id: z.string(),
  url: z.string().url(),
  title: z.string(),
  duration: z.number().positive(),
  tags: z.array(z.string()),
  thumbnail: z.string().url(),
});

export type AnimeVideo = z.infer<typeof animeVideoSchema>;

// Query parameters schema
export const animeQuerySchema = z.object({
  keyword: z.string().optional(),
  tag: z.string().optional(),
  count: z.coerce.number().positive().optional().default(1),
  minDuration: z.coerce.number().positive().optional(),
  maxDuration: z.coerce.number().positive().optional(),
  sort: z.enum(['random', 'title', 'duration']).optional().default('random'),
});

export type AnimeQuery = z.infer<typeof animeQuerySchema>;
