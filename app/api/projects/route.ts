import sharp from "sharp";
import { isAdmin } from "../../lib/auth";
import { addProject, listProjects } from "../../lib/store";
import { CATEGORY_OPTIONS, type Category } from "../../lib/types";

export const dynamic = "force-dynamic";

// Public: the website reads projects added from the admin panel.
export async function GET() {
  try {
    return Response.json({ projects: await listProjects() }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ projects: [] });
  }
}

// Admin only: add a project.
export async function POST(request: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Please log in first." }, { status: 401 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "Invalid form data." }, { status: 400 });
  }

  const title = String(form.get("title") ?? "").trim();
  const description = String(form.get("description") ?? "").trim();
  const category = String(form.get("category") ?? "") as Category;
  const link = String(form.get("link") ?? "").trim();
  const file = form.get("image");

  const cat = CATEGORY_OPTIONS.find((c) => c.id === category);
  if (title.length < 2 || title.length > 80) return Response.json({ error: "Project name must be 2–80 characters." }, { status: 400 });
  if (description.length < 10 || description.length > 600) return Response.json({ error: "Description must be 10–600 characters." }, { status: 400 });
  if (!cat) return Response.json({ error: "Choose a category." }, { status: 400 });
  if (link && !/^https?:\/\//i.test(link)) return Response.json({ error: "Link must start with http:// or https://" }, { status: 400 });
  if (!(file instanceof File) || file.size === 0) return Response.json({ error: "Please choose a project picture." }, { status: 400 });
  if (!/^image\/(jpeg|png|webp|gif|avif)$/.test(file.type)) return Response.json({ error: "Picture must be JPG, PNG or WebP." }, { status: 400 });
  if (file.size > 12 * 1024 * 1024) return Response.json({ error: "Picture is larger than 12 MB." }, { status: 400 });

  let buffer: Buffer;
  try {
    // compress automatically: max 900px wide, WebP
    buffer = await sharp(Buffer.from(await file.arrayBuffer()))
      .rotate()
      .resize({ width: 900, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toBuffer();
  } catch {
    return Response.json({ error: "Could not read that picture. Try another file." }, { status: 400 });
  }

  try {
    const project = await addProject({ title, description, category, label: cat.tag, link: link || undefined }, buffer);
    return Response.json({ project });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "";
    const readOnly = /EROFS|EACCES|read-only|ENOENT|token/i.test(msg);
    return Response.json(
      { error: readOnly ? "Server could not save the project. On Vercel, connect Vercel Blob storage (see README-ADMIN.md)." : "Could not save the project." },
      { status: 500 }
    );
  }
}
