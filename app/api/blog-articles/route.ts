import { NextRequest, NextResponse } from "next/server";
import { readdir, readFile, writeFile, mkdir, copyFile, stat } from "fs/promises";
import path from "path";

const BLOGS_DIR = path.join(process.cwd(), "content", "blogs");
const PUBLIC_IMAGES_DIR = path.join(process.cwd(), "public", "blog-images");

function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/['']/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .substring(0, 80);
}

/** Check if a file exists */
async function exists(p: string): Promise<boolean> {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

/** Restore images from content/blogs/<slug>/images/ to public/blog-images/<slug>/ if missing */
async function restoreImages(slug: string): Promise<void> {
  const contentImagesDir = path.join(BLOGS_DIR, slug, "images");
  if (!(await exists(contentImagesDir))) return;

  const publicSlugDir = path.join(PUBLIC_IMAGES_DIR, slug);
  await mkdir(publicSlugDir, { recursive: true });

  const files = await readdir(contentImagesDir);
  for (const file of files) {
    const publicPath = path.join(publicSlugDir, file);
    if (!(await exists(publicPath))) {
      await copyFile(path.join(contentImagesDir, file), publicPath);
      console.log(`[blog-articles] Restored image ${slug}/${file} to public/`);
    }
  }
}

/** GET: Load all persisted articles and restore missing images to public/ */
export async function GET() {
  try {
    await mkdir(BLOGS_DIR, { recursive: true });
    const entries = await readdir(BLOGS_DIR, { withFileTypes: true });

    const articles: Record<string, { markdown: string; writtenAt: string; source?: string }> = {};

    // Read folder-based articles: content/blogs/<slug>/article.json
    for (const entry of entries) {
      if (entry.isDirectory()) {
        const articlePath = path.join(BLOGS_DIR, entry.name, "article.json");
        try {
          const raw = await readFile(articlePath, "utf-8");
          const data = JSON.parse(raw);
          if (data.title && data.markdown) {
            articles[data.title] = {
              markdown: data.markdown,
              writtenAt: data.writtenAt || new Date().toISOString(),
              source: data.source,
            };
            // Restore images to public/ if missing
            await restoreImages(entry.name);
          }
        } catch {
          // Not a valid article folder, skip
        }
      }

      // Legacy: read flat <slug>.json files from before folder migration
      if (entry.isFile() && entry.name.endsWith(".json")) {
        try {
          const raw = await readFile(path.join(BLOGS_DIR, entry.name), "utf-8");
          const data = JSON.parse(raw);
          if (data.title && data.markdown && !articles[data.title]) {
            articles[data.title] = {
              markdown: data.markdown,
              writtenAt: data.writtenAt || new Date().toISOString(),
              source: data.source,
            };
          }
        } catch {
          console.warn(`[blog-articles] Failed to parse legacy ${entry.name}, skipping`);
        }
      }
    }

    return NextResponse.json({ success: true, articles });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    console.error("[blog-articles] GET failed:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

/** POST: Save article to content/blogs/<slug>/article.json and copy images alongside */
export async function POST(req: NextRequest) {
  try {
    const { title, markdown, writtenAt, source, generatedImages } = await req.json();

    if (!title || !markdown) {
      return NextResponse.json({ error: "Missing title or markdown" }, { status: 400 });
    }

    const slug = slugify(title);
    const articleDir = path.join(BLOGS_DIR, slug);
    await mkdir(articleDir, { recursive: true });

    // Save article.json
    const articleData: Record<string, unknown> = {
      title,
      markdown,
      writtenAt: writtenAt || new Date().toISOString(),
      source: source || "simple",
    };
    if (generatedImages) {
      articleData.generatedImages = generatedImages;
    }

    await writeFile(
      path.join(articleDir, "article.json"),
      JSON.stringify(articleData, null, 2),
      "utf-8",
    );

    // Copy generated images from public/blog-images/<slug>/ to content/blogs/<slug>/images/
    const publicSlugDir = path.join(PUBLIC_IMAGES_DIR, slug);
    if (await exists(publicSlugDir)) {
      const imagesDir = path.join(articleDir, "images");
      await mkdir(imagesDir, { recursive: true });

      const imageFiles = await readdir(publicSlugDir);
      for (const file of imageFiles) {
        const src = path.join(publicSlugDir, file);
        const dest = path.join(imagesDir, file);
        await copyFile(src, dest);
      }
      console.log(`[blog-articles] Copied ${imageFiles.length} image(s) to content/blogs/${slug}/images/`);
    }

    console.log(`[blog-articles] Saved ${slug}/article.json`);
    return NextResponse.json({ success: true, slug });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    console.error("[blog-articles] POST failed:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
