// Blog articles. Add a new article by adding an entry to this array;
// it will automatically appear on /blog and get its own /blog/[slug] page.
// Use "## " at the start of a content string to render it as a heading.
export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string[];
};

export const posts: BlogPost[] = [
  {
    slug: "how-falestix-builds-websites-apps-and-ai-solutions",
    title: "How Falestix Builds Websites, Apps and AI Solutions for Growing Businesses",
    date: "2026-12-10",
    excerpt:
      "A look at how Falestix approaches websites, mobile apps, video, marketing and AI agents — from first conversation to launch and beyond.",
    content: [
      "Falestix is a USA-registered LLC and digital studio that builds websites, mobile apps, video content, marketing and AI agents for growing businesses. With 30+ projects delivered, our focus is simple: build digital products that are fast, clear and genuinely useful for the people who use them.",
      "## Start with the goal, not the technology",
      "Every project starts with a conversation about what the business is trying to achieve. Are you trying to win more enquiries, sell online, save your team time, or launch something entirely new? The answer shapes everything that follows — the pages we design, the features we build, and the tools we choose.",
      "## Websites that load fast and read clearly",
      "A good business website has to do three things well: explain what you offer, make it easy to contact you, and load quickly on any device. We build with modern frameworks, keep pages lean, and write copy that speaks plainly about services and next steps, so visitors can act without hunting for information.",
      "## Apps and AI where they earn their place",
      "Mobile apps and AI agents are powerful, but only when they solve a real problem. That might mean an app that keeps customers coming back, or an AI assistant that answers common questions and captures leads while your team is offline. We look for the smallest version that delivers real value first, then improve it based on how people actually use it.",
      "## Launch is the beginning",
      "Going live is not the finish line. After launch we watch how the site or app performs, fix what is not working, and add improvements in small, safe steps. That steady approach keeps your digital presence current without expensive rebuilds.",
      "## Have a project in mind?",
      "If you are planning a website, an app, or an AI solution for your business, we would love to hear about it. Reach out through the contact section on our home page and tell us what you are building — we will reply with honest next steps.",
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}
