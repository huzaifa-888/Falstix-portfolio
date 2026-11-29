import { isAdmin } from "../../../lib/auth";
import { removeProject } from "../../../lib/store";

export async function DELETE(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return Response.json({ error: "Please log in first." }, { status: 401 });
  const { id } = await ctx.params;
  const ok = await removeProject(id);
  return ok ? Response.json({ ok: true }) : Response.json({ error: "Project not found." }, { status: 404 });
}
