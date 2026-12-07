export type CategoryId = "all" | "web" | "app" | "video" | "marketing" | "ai-agent";

export type Project = {
  img: string;
  title: string;
  description: string;
  category: Exclude<CategoryId, "all">;
  label: string;
  link?: string;
  video?: string;
  custom?: boolean;
};

export const projects: Project[] = [
  // Web Projects
  {
    img: "/w01.jpg",
    title: "Creative Landing Page",
    description:
      "Modern responsive website built with Next.js featuring smooth animations, mobile-first design, and conversion-focused layout for maximum results.",
    category: "web",
    label: "Web Design",
    link: "https://e-com-w-git-main-huzaifa-888s-projects.vercel.app",
  },
  {
    img: "/w4.jpg",
    title: "Business Website",
    description:
      "Full-featured online store with product listings, cart functionality, and a streamlined checkout experience built for real-world sales.",
    category: "web",
    label: "Corporate",
    link: "https://piz-4ltm9cv9d-quranhosting60-bots-projects.vercel.app",
  },
  {
    img: "/im.jpg",
    title: "WhatsApp Privacy Tool",
    description:
      "Hide phone numbers on WhatsApp Web and block sending numbers in messages — simple, automatic privacy protection.",
    category: "web",
    label: "Privacy Tool",
    video: "https://drive.google.com/file/d/10mtj9WMwoWyfIgLAyhyUFlLfN3MLNy1G/view?usp=drive_link",
  },
  {
    img: "/web.jpg",
    title: "Roofing & Shades Business Website",
    description:
      "Professional business website for a roofing tiles and shades company, built to showcase services and support Google Ads campaigns with a custom domain and business email setup.",
    category: "web",
    label: "Business Website",
    link: "https://www.qameedomuzalat.store",
  },

  // App Projects
  {
    img: "/a01.jpg",
    title: "Task Manager App",
    description:
      "Cross-platform app with cloud sync, real-time collaboration, and smart reminders designed to keep teams organized and on track.",
    category: "app",
    label: "Mobile App",
    video: "https://youtube.com/shorts/s1cPZ9GIxjM?si=syjveFvbzmabf3iv",
  },
  {
    img: "/a02.jpg",
    title: "Productivity App",
    description:
      "Daily habit and goal tracking with analytics dashboard, streak system, and weekly reports for highly focused individuals.",
    category: "app",
    label: "Productivity",
    video: "https://youtube.com/shorts/D558TdNEfX8?si=ULWLv8HrIrmuKPj4",
  },
  {
    img: "/desk.jpg",
    title: "Inventory Desktop App",
    description:
      "Robust stock management system with barcode scanning, low-stock alerts, and detailed reporting for small to mid-size businesses.",
    category: "app",
    label: "Desktop App",
    video: "https://youtu.be/rKAReNowzZ4?si=LoMkM3KaQ8hJ5dQw",
  },

  // Video Projects
  {
    img: "/v1.jpg",
    title: "YouTube Editing",
    description:
      "Professional long-form edit with dynamic cuts, motion graphics, color grading, and pacing optimized for viewer retention.",
    category: "video",
    label: "YouTube",
    video:
      "https://drive.google.com/file/d/1XbmzQOJQTxfOUjqUpRniVTlltXRkebO7/view?usp=drivesdk",
  },
  {
    img: "/v2.jpg",
    title: "Reels Editing",
    description:
      "High-energy short-form reels crafted for virality with fast cuts, trending audio sync, and hook-first storytelling structure.",
    category: "video",
    label: "Short Form",
    video:
      "https://drive.google.com/file/d/1h6SU3dp864Qi4u3aOb4aTciG4AhzSWSn/view?usp=drivesdk",
  },
  {
    img: "/v3.jpg",
    title: "Podcast Editing",
    description:
      "Podcast-to-shorts conversion pipeline — clipping highlights, adding captions, and formatting for all major short-form platforms.",
    category: "video",
    label: "Podcast",
    video:
      "https://drive.google.com/file/d/1js1Xt9hKFGYFH3MEd8YCI1hshfv3UGKJ/view?usp=drivesdk",
  },
  {
    img: "/v4.jpg",
    title: "Nature Editing",
    description:
      "Cinematic documentary edit with LUT-based color grading, ambient sound design, and seamless transitions for premium storytelling.",
    category: "video",
    label: "Cinematic",
    video:
      "https://drive.google.com/file/d/1CL4yO-VGHVri84RodMrEN6wKcr0FPiaO/view?usp=drivesdk",
  },

  // Marketing Projects
  {
    img: "/D1.jpeg",
    title: "Ad Campaign",
    description:
      "End-to-end Meta & Google Ads management — audience targeting, creative A/B testing, and budget optimization to drive measurable ROI.",
    category: "marketing",
    label: "Paid Ads",
  },
  {
    img: "/d2.jpeg",
    title: "Social Media Growth",
    description:
      "Data-driven brand scaling strategy covering content planning, engagement frameworks, and platform-specific growth playbooks.",
    category: "marketing",
    label: "Social Media",
  },

  // AI Agent Projects
  {
    img: "/A1.jpg",
    title: "Auto Email-Marketing AI-Agent",
    description:
      "An AI agent that writes, personalizes, and sends high-converting email campaigns automatically — no manual copywriting or scheduling needed.",
    category: "ai-agent",
    label: "AI Agent",
    video: "https://drive.google.com/file/d/10yDZPCfYjVaJJkmV18W-kyfJgT2qb5yH/view?usp=drive_link",
  },
  {
    img: "/A2.jpg",
    title: "Auto Posting on Instagram AI-Agent",
    description:
      "An AI agent that auto-generates captions and posts to Instagram on schedule — no manual posting required.",
    category: "ai-agent",
    label: "AI Agent",
    video: "https://drive.google.com/file/d/1_UgjKYJ7jJy3_Wqjrhd5TkgS406dVjLE/view?usp=drive_link",
  },
  {
    img: "/A3.jpg",
    title: "WhatsApp Customer Support AI Agent",
    description:
      "An AI agent that auto-replies and follows up with customers on WhatsApp — so no chat ever goes unanswered.",
    category: "ai-agent",
    label: "AI Agent",
    video: "https://drive.google.com/file/d/1Z4-mUiMFEbxazpBweTYzX8K1vKHW890j/view?usp=drive_link",
  },
  {
    img: "/A4.jpg",
    title: "Hospital Appointment AI Agent",
    description:
      "An AI agent that books, reschedules, and cancels hospital appointments automatically — no front-desk staff needed.",
    category: "ai-agent",
    label: "AI Agent",
    video: "https://drive.google.com/file/d/19anIvUTgA6yHEB2aNpD1rTXbHWLR5Kaw/view?usp=drive_link",
  },
];
