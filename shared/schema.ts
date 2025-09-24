import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const movies = pgTable("movies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  synopsis: text("synopsis").notNull(),
  year: integer("year").notNull(),
  duration: integer("duration").notNull(), // in minutes
  rating: real("rating").notNull(),
  genre: text("genre").notNull(),
  cast: text("cast").array().notNull(),
  director: text("director").notNull(),
  posterUrl: text("poster_url").notNull(),
  backdropUrl: text("backdrop_url").notNull(),
  videoUrl: text("video_url").notNull(),
  downloadUrl: text("download_url").notNull(),
  featured: boolean("featured").default(false),
  trending: boolean("trending").default(false),
});

export const insertMovieSchema = createInsertSchema(movies).omit({
  id: true,
});

export type InsertMovie = z.infer<typeof insertMovieSchema>;
export type Movie = typeof movies.$inferSelect;

// Search and filter types
export const searchMoviesSchema = z.object({
  title: z.string().optional(),
  genre: z.string().optional(),
  year: z.number().optional(),
  featured: z.boolean().optional(),
  trending: z.boolean().optional(),
});

export type SearchMoviesParams = z.infer<typeof searchMoviesSchema>;
