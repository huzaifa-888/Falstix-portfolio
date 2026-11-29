export type Category = "web" | "app" | "video" | "marketing" | "ai-agent";

export const CATEGORY_OPTIONS: { id: Category; label: string; tag: string }[] = [
  { id: "web", label: "Web", tag: "Web Project" },
  { id: "app", label: "App", tag: "App Project" },
  { id: "video", label: "Video", tag: "Video Editing" },
  { id: "marketing", label: "Marketing", tag: "Digital Marketing" },
  { id: "ai-agent", label: "AI Agent", tag: "AI Agent" },
];

export type CustomProject = {
  id: string;
  title: string;
  description: string;
  category: Category;
  label: string;
  img: string; // URL (local /api/uploads/... or Vercel Blob URL)
  link?: string;
  createdAt: number;
};
