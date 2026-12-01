import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-dynamic";

const EXPORT_DIR = "/tmp/dalabengba_exports";

export async function POST(req: Request) {
  try {
    await mkdir(EXPORT_DIR, { recursive: true });
    const url = new URL(req.url);
    const resTag = (url.searchParams.get("res") ?? "720p").replace(/[^a-zA-Z0-9_-]/g, "");
    const id = `dalabengba_soft3d_${resTag}_${Date.now()}`;
    const filePath = path.join(EXPORT_DIR, `${id}.mp4`);
    const ab = await req.arrayBuffer();
    if (!ab || ab.byteLength < 256) {
      return Response.json({ ok: false, error: "Empty MP4 payload" }, { status: 400 });
    }
    await writeFile(filePath, Buffer.from(ab));
    return Response.json({
      ok: true,
      id,
      size: ab.byteLength,
      downloadUrl: `/api/export-mp4?id=${encodeURIComponent(id)}&dl=1`,
      streamUrl: `/api/export-mp4?id=${encodeURIComponent(id)}`,
    });
  } catch (e) {
    return Response.json({ ok: false, error: String(e) }, { status: 500 });
  }
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const id = (url.searchParams.get("id") ?? "").replace(/[^a-zA-Z0-9_-]/g, "");
  const dl = url.searchParams.get("dl") === "1";
  if (!id) {
    return Response.json({ ok: false, error: "Missing id" }, { status: 400 });
  }
  const filePath = path.join(EXPORT_DIR, `${id}.mp4`);
  try {
    const info = await stat(filePath);
    const data = await readFile(filePath);
    const range = req.headers.get("range");
    const baseHeaders: Record<string, string> = {
      "Content-Type": "video/mp4",
      "Accept-Ranges": "bytes",
      "Cache-Control": "no-store",
    };
    if (dl) {
      baseHeaders["Content-Disposition"] = `attachment; filename="${id}.mp4"`;
    } else {
      baseHeaders["Content-Disposition"] = `inline; filename="${id}.mp4"`;
    }

    if (range) {
      const m = /^bytes=(\d+)-(\d*)$/.exec(range);
      if (m) {
        const start = parseInt(m[1], 10);
        const end = m[2] ? Math.min(info.size - 1, parseInt(m[2], 10)) : info.size - 1;
        if (start <= end && start < info.size) {
          const slice = data.subarray(start, end + 1);
          return new Response(slice, {
            status: 206,
            headers: {
              ...baseHeaders,
              "Content-Range": `bytes ${start}-${end}/${info.size}`,
              "Content-Length": String(slice.byteLength),
            },
          });
        }
      }
    }

    return new Response(data, {
      status: 200,
      headers: {
        ...baseHeaders,
        "Content-Length": String(info.size),
      },
    });
  } catch {
    return Response.json({ ok: false, error: "Export file not found" }, { status: 404 });
  }
}
