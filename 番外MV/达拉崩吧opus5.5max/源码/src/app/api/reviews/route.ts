import { addReview, listReviews } from "@/lib/mv-data";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const reviews = await listReviews();
    return Response.json({ ok: true, reviews });
  } catch (e) {
    return Response.json({ ok: false, error: String(e) }, { status: 500 });
  }
}

export async function POST(req: Request) {
  let body: { shotCode?: string; note?: string; author?: string; atTime?: number } = {};
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "invalid json" }, { status: 400 });
  }
  const shotCode = String(body.shotCode ?? "").trim();
  const note = String(body.note ?? "").trim();
  if (!/^[A-Z]\d{1,2}[a-z]?$/.test(shotCode) || !note) {
    return Response.json({ ok: false, error: "valid shotCode and note are required" }, { status: 400 });
  }
  try {
    const review = await addReview(shotCode, note.slice(0, 1000), String(body.author ?? "导演").slice(0, 64) || "导演", typeof body.atTime === "number" ? body.atTime : undefined);
    return Response.json({ ok: true, review });
  } catch (e) {
    return Response.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
