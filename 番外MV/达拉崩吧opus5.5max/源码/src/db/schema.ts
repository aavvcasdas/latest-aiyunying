import { integer, jsonb, pgTable, real, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

/** 分镜表：每镜的时间、布景、演员、机位与审片状态 */
export const mvShots = pgTable("mv_shots", {
  id: serial("id").primaryKey(),
  code: varchar("code", { length: 8 }).notNull().unique(),
  idx: integer("idx").notNull(),
  act: varchar("act", { length: 16 }).notNull(),
  tStart: real("t_start").notNull(),
  tEnd: real("t_end").notNull(),
  setName: varchar("set_name", { length: 64 }).notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  cast: jsonb("cast").$type<string[]>().notNull().default([]),
  camera: text("camera").notNull().default(""),
  lyricIds: jsonb("lyric_ids").$type<number[]>().notNull().default([]),
  status: varchar("status", { length: 16 }).notNull().default("draft"),
  notes: text("notes").notNull().default(""),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/** 歌词时间轴（46 句） */
export const mvLyrics = pgTable("mv_lyrics", {
  id: serial("id").primaryKey(),
  idx: integer("idx").notNull().unique(),
  tStart: real("t_start").notNull(),
  tEnd: real("t_end").notNull(),
  text: text("text").notNull(),
  kind: varchar("kind", { length: 8 }).notNull().default("line"),
  speaker: varchar("speaker", { length: 16 }),
});

/** 审片留言 */
export const mvReviews = pgTable("mv_reviews", {
  id: serial("id").primaryKey(),
  shotCode: varchar("shot_code", { length: 8 }).notNull(),
  author: varchar("author", { length: 64 }).notNull().default("导演"),
  note: text("note").notNull(),
  atTime: real("at_time"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type MvShot = typeof mvShots.$inferSelect;
export type MvLyric = typeof mvLyrics.$inferSelect;
export type MvReview = typeof mvReviews.$inferSelect;
