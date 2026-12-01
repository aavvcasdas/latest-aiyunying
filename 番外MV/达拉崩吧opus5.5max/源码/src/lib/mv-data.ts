import { asc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { mvLyrics, mvReviews, mvShots } from "@/db/schema";
import { LYRICS, SHOTS } from "@/mv/timeline";

/** 首次访问或分镜扩增时用分镜表 / 歌词表的纯数据填充数据库（幂等同步） */
export async function ensureSeeded() {
  const existing = await db.select({ code: mvShots.code, status: mvShots.status, notes: mvShots.notes }).from(mvShots).orderBy(asc(mvShots.idx));
  const same = existing.length === SHOTS.length && existing.every((r, i) => r.code === SHOTS[i].id);
  if (!same) {
    const keep = new Map(existing.map((r) => [r.code, r]));
    await db.delete(mvShots);
    await db.insert(mvShots).values(
      SHOTS.map((s, i) => ({
        code: s.id,
        idx: i,
        act: s.act,
        tStart: s.t0,
        tEnd: s.t1,
        setName: s.set,
        title: s.title,
        description: s.desc,
        cast: s.cast,
        camera: s.camera,
        lyricIds: s.lyrics,
        status: keep.get(s.id)?.status ?? "draft",
        notes: keep.get(s.id)?.notes ?? "",
      })),
    );
  }

  const [{ count: lyricCount }] = await db.select({ count: sql<number>`count(*)::int` }).from(mvLyrics);
  if (lyricCount !== LYRICS.length) {
    await db.delete(mvLyrics);
    await db.insert(mvLyrics).values(
      LYRICS.map((l) => ({
        idx: l.i,
        tStart: l.t0,
        tEnd: l.t1,
        text: l.text,
        kind: l.kind,
        speaker: l.who ?? null,
      })),
    );
  }
}

export async function listShots() {
  await ensureSeeded();
  return db.select().from(mvShots).orderBy(asc(mvShots.idx));
}

export async function listLyrics() {
  await ensureSeeded();
  return db.select().from(mvLyrics).orderBy(asc(mvLyrics.idx));
}

export async function listReviews() {
  return db.select().from(mvReviews).orderBy(asc(mvReviews.createdAt));
}

export async function updateShot(code: string, patch: { status?: string; notes?: string }) {
  const values: Partial<typeof mvShots.$inferInsert> = { updatedAt: new Date() };
  if (patch.status !== undefined) values.status = patch.status;
  if (patch.notes !== undefined) values.notes = patch.notes;
  const [row] = await db.update(mvShots).set(values).where(eq(mvShots.code, code)).returning();
  return row ?? null;
}

export async function addReview(shotCode: string, note: string, author = "导演", atTime?: number) {
  const [row] = await db.insert(mvReviews).values({ shotCode, note, author, atTime: atTime ?? null }).returning();
  return row;
}
