import { NextResponse } from "next/server";
import type { Product, VideoShowcase } from "@/lib/types";

export interface StoredTheatreAd {
  product: Product;
  video: VideoShowcase;
}

const g = globalThis as unknown as {
  __plazzaTheatreAds?: StoredTheatreAd[];
  __plazzaMediaStore?: Map<string, { data: Uint8Array; contentType: string }>;
};

if (!g.__plazzaTheatreAds) g.__plazzaTheatreAds = [];
if (!g.__plazzaMediaStore) g.__plazzaMediaStore = new Map();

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

async function readPersistedAds(): Promise<StoredTheatreAd[]> {
  const node = await getNodeFs();
  if (node) {
    try {
      const filePath = node.path.join(process.cwd(), ".data", "theatre-ads.json");
      const raw = await node.fs.readFile(filePath, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        g.__plazzaTheatreAds = parsed;
        return parsed;
      }
    } catch {
      // file may not exist yet
    }
  }
  return g.__plazzaTheatreAds || [];
}

async function writePersistedAds(ads: StoredTheatreAd[]) {
  g.__plazzaTheatreAds = ads;
  const node = await getNodeFs();
  if (node) {
    try {
      const dir = node.path.join(process.cwd(), ".data");
      await node.fs.mkdir(dir, { recursive: true });
      await node.fs.writeFile(
        node.path.join(dir, "theatre-ads.json"),
        JSON.stringify(ads, null, 2),
        "utf8"
      );
    } catch {
      // ignore on read-only FS
    }
  }
}

async function saveMediaFile(
  file: File,
  prefix: string
): Promise<string | null> {
  try {
    const buffer = new Uint8Array(await file.arrayBuffer());
    const extMatch = file.name.match(/\.[a-zA-Z0-9]+$/);
    const ext = extMatch ? extMatch[0].toLowerCase() : "";
    const safeName = `${prefix}-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}${ext}`;
    const contentType = file.type || "application/octet-stream";

    g.__plazzaMediaStore?.set(safeName, { data: buffer, contentType });

    const node = await getNodeFs();
    if (node) {
      try {
        const uploadsDir = node.path.join(process.cwd(), ".data", "uploads");
        await node.fs.mkdir(uploadsDir, { recursive: true });
        await node.fs.writeFile(node.path.join(uploadsDir, safeName), buffer);
        await node.fs.writeFile(
          node.path.join(uploadsDir, `${safeName}.meta.json`),
          JSON.stringify({ contentType })
        );
      } catch {
        // ignore on read-only FS
      }
    }

    return `/api/theatre-media/${encodeURIComponent(safeName)}`;
  } catch {
    return null;
  }
}

export async function GET() {
  const ads = await readPersistedAds();
  return NextResponse.json({ ads });
}

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let product: Product;
    let video: VideoShowcase;

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const payloadRaw = formData.get("payload");
      if (typeof payloadRaw !== "string") {
        return NextResponse.json({ error: "Missing payload" }, { status: 400 });
      }
      const parsed = JSON.parse(payloadRaw) as StoredTheatreAd;
      product = parsed.product;
      video = parsed.video;

      const mediaFile = formData.get("media");
      if (mediaFile instanceof File && mediaFile.size > 0) {
        const permanentUrl = await saveMediaFile(mediaFile, "media");
        if (permanentUrl) {
          if (mediaFile.type.startsWith("video/")) {
            video.videoUrl = permanentUrl;
          } else {
            video.imageUrl = permanentUrl;
          }
        }
      }

      const iconFile = formData.get("icon");
      if (iconFile instanceof File && iconFile.size > 0) {
        const iconPermanentUrl = await saveMediaFile(iconFile, "icon");
        if (iconPermanentUrl) {
          product.iconUrl = iconPermanentUrl;
        }
      }
    } else {
      const body = (await req.json()) as StoredTheatreAd;
      product = body.product;
      video = body.video;
    }

    if (!product?.id || !video?.id) {
      return NextResponse.json({ error: "Invalid ad payload" }, { status: 400 });
    }

    const existing = await readPersistedAds();
    const filtered = existing.filter(
      (item) => item.product.id !== product.id && item.video.id !== video.id
    );
    const updated = [{ product, video }, ...filtered];
    await writePersistedAds(updated);

    return NextResponse.json({ ad: { product, video } }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save ad" },
      { status: 500 }
    );
  }
}
