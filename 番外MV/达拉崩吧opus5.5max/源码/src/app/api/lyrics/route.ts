import { listLyrics } from "@/lib/mv-data";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const lyrics = await listLyrics();
    return Response.json({ ok: true, lyrics });
  } catch (e) {
    return Response.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
