import { listShots } from "@/lib/mv-data";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const shots = await listShots();
    return Response.json({ ok: true, shots });
  } catch (e) {
    return Response.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
