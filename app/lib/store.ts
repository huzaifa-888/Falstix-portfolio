import fs from "node:fs/promises";
import path from "node:path";
import { put, list, del } from "@vercel/blob";
import type { CustomProject } from "./types";

/**
 * Storage for projects added from /admin.
 *  - If BLOB_READ_WRITE_TOKEN is set (Vercel Blob)  -> saved in Vercel Blob (works on Vercel).
 *  - Otherwise                                      -> saved on disk in ./data (works on your PC / VPS).
 */
const blobEnabled = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);
const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "projects.json");
const UPLOAD_DIR = path.join(DATA_DIR, "uploads");

async function readDisk(): Promise<CustomProject[]> {
  try {
    return JSON.parse(await fs.readFile(DB_FILE, "utf8")) as CustomProject[];
  } catch {
    return [];
  }
}

export async function listProjects(): Promise<CustomProject[]> {
  let items: CustomProject[] = [];
  if (blobEnabled()) {
    const { blobs } = await list({ prefix: "portfolio/projects/" });
    const loaded = await Promise.all(
      blobs.map(async (b) => {
        try {
          const r = await fetch(b.url, { cache: "no-store" });
          return (await r.json()) as CustomProject;
        } catch {
          return null;
        }
      })
    );
    items = loaded.filter((x): x is CustomProject => Boolean(x));
  } else {
    items = await readDisk();
  }
  return items.sort((a, b) => b.createdAt - a.createdAt);
}

export async function addProject(
  data: Omit<CustomProject, "id" | "createdAt" | "img">,
  image: Buffer
): Promise<CustomProject> {
  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
  const createdAt = Date.now();

  if (blobEnabled()) {
    const img = await put(`portfolio/images/${id}.webp`, image, {
      access: "public",
      contentType: "image/webp",
      addRandomSuffix: false,
    });
    const project: CustomProject = { ...data, id, createdAt, img: img.url };
    await put(`portfolio/projects/${id}.json`, JSON.stringify(project), {
      access: "public",
      contentType: "application/json",
      addRandomSuffix: false,
    });
    return project;
  }

  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.writeFile(path.join(UPLOAD_DIR, `${id}.webp`), image);
  const project: CustomProject = { ...data, id, createdAt, img: `/api/uploads/${id}.webp` };
  const all = await readDisk();
  all.push(project);
  await fs.writeFile(DB_FILE, JSON.stringify(all, null, 2));
  return project;
}

export async function removeProject(id: string): Promise<boolean> {
  if (!/^[a-z0-9]+$/i.test(id)) return false;

  if (blobEnabled()) {
    const { blobs } = await list({ prefix: `portfolio/` });
    const urls = blobs
      .filter((b) => b.pathname === `portfolio/projects/${id}.json` || b.pathname === `portfolio/images/${id}.webp`)
      .map((b) => b.url);
    if (!urls.length) return false;
    await del(urls);
    return true;
  }

  const all = await readDisk();
  const next = all.filter((p) => p.id !== id);
  if (next.length === all.length) return false;
  await fs.writeFile(DB_FILE, JSON.stringify(next, null, 2));
  await fs.rm(path.join(UPLOAD_DIR, `${id}.webp`), { force: true });
  return true;
}

export async function readUpload(name: string): Promise<Buffer | null> {
  if (!/^[a-z0-9]+\.webp$/i.test(name)) return null;
  try {
    return await fs.readFile(path.join(UPLOAD_DIR, name));
  } catch {
    return null;
  }
}
