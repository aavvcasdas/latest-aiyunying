import { updateShot } from "@/lib/mv-data";

export const dynamic = "force-dynamic";

const STATUSES = new Set(["draft", "ok", "fix"]);

export async function PATCH(req: Request, ctx: { params: Promise<{ code: string }> }) {
  const { code } = await ctx.params;
  let body: { status?: string; notes?: string } = {};
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "invalid json" }, { status: 400 });
  }
  if (body.status !== undefined && !STATUSES.has(body.status)) {
    return Response.json({ ok: false, error: "status must be draft | ok | fix" }, { status: 400 });
  }
  if (body.notes !== undefined && typeof body.notes !== "string") {
    return Response.json({ ok: false, error: "notes must be a string" }, { status: 400 });
  }
  try {
    const shot = await updateShot(code, { status: body.status, notes: body.notes?.slice(0, 2000) });
    if (!shot) return Response.json({ ok: false, error: "not found" }, { status: 404 });
    return Response.json({ ok: true, shot });
  } catch (e) {
    return Response.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
