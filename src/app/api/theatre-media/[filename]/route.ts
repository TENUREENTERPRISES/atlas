import { NextResponse } from "next/server";

const g = globalThis as unknown as {
  __plazzaMediaStore?: Map<string, { data: Uint8Array; contentType: string }>;
};

async function getNodeFs() {
  try {
    if (typeof process === "undefined" || !process.versions?.node) return null;
    const fs = await import(/* webpackIgnore: true */ "node:fs/promises");
    const path = await import(/* webpackIgnore: true */ "node:path");
    return { fs, path };
  } catch {
    return null;
  }
}

function guessContentType(filename: string): string {
  const lower = filename.toLowerCase();
  if (lower.endsWith(".mp4")) return "video/mp4";
  if (lower.endsWith(".webm")) return "video/webm";
  if (lower.endsWith(".mov")) return "video/quicktime";
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".gif")) return "image/gif";
  return "application/octet-stream";
}

export async function GET(
  req: Request,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params;
  const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, "");
  if (!safeName) {
    return NextResponse.json({ error: "Invalid filename" }, { status: 400 });
  }

  let data: Uint8Array | null = null;
  let contentType = guessContentType(safeName);

  const mem = g.__plazzaMediaStore?.get(safeName);
  if (mem) {
    data = mem.data;
    contentType = mem.contentType;
  } else {
    const node = await getNodeFs();
    if (node) {
      try {
        const uploadsDir = node.path.join(process.cwd(), ".data", "uploads");
        const fileBuf = await node.fs.readFile(node.path.join(uploadsDir, safeName));
        data = new Uint8Array(fileBuf);
        try {
          const metaRaw = await node.fs.readFile(
            node.path.join(uploadsDir, `${safeName}.meta.json`),
            "utf8"
          );
          const meta = JSON.parse(metaRaw);
          if (meta?.contentType) contentType = meta.contentType;
        } catch {
          // fallback to guessed contentType
        }
      } catch {
        data = null;
      }
    }
  }

  if (!data) {
    return NextResponse.json({ error: "Media not found" }, { status: 404 });
  }

  const total = data.byteLength;
  const rangeHeader = req.headers.get("range");

  if (rangeHeader) {
    const match = rangeHeader.match(/bytes=(\d+)-(\d*)/);
    if (match) {
      const start = parseInt(match[1], 10);
      const end = match[2] ? Math.min(parseInt(match[2], 10), total - 1) : total - 1;
      if (start < total && end >= start) {
        const chunk = data.slice(start, end + 1);
        return new NextResponse(chunk, {
          status: 206,
          headers: {
            "Content-Type": contentType,
            "Content-Range": `bytes ${start}-${end}/${total}`,
            "Accept-Ranges": "bytes",
            "Content-Length": String(chunk.byteLength),
            "Cache-Control": "public, max-age=31536000, immutable",
          },
        });
      }
    }
  }

  return new NextResponse(Buffer.from(data), {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Accept-Ranges": "bytes",
      "Content-Length": String(total),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
