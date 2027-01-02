import type { MetadataRoute } from "next";

const BASE = "https://www.falestix.site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/blog`, changeFrequency: "weekly", priority: 0.8 },
    {
      url: `${BASE}/blog/how-falestix-builds-websites-apps-and-ai-solutions`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    { url: `${BASE}/services/nextjs-web-development`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/services/flutter-app-development`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/services/ai-chatbot-development`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/services/wordpress-woocommerce-development`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/blog/how-much-does-a-nextjs-website-cost`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/how-to-hire-a-flutter-developer`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/ai-voice-agents-for-small-businesses`, changeFrequency: "monthly", priority: 0.7 },
      {
      url: `${BASE}/blog/whatsapp-chatbots-for-small-businesses`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
      { url: `${BASE}/blog/whatsapp-chatbot-for-small-businesses`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/n8n-automation-for-small-businesses`, changeFrequency: "monthly", priority: 0.7 },
      { url: `${BASE}/blog/crm-booking-automation-for-small-businesses`, changeFrequency: "monthly", priority: 0.7 },
      { url: `${BASE}/blog/why-your-business-website-is-not-bringing-enquiries`, changeFrequency: "monthly", priority: 0.7 },
      { url: `${BASE}/blog/google-business-profile-local-seo-guide`, changeFrequency: "monthly", priority: 0.7 },
      { url: `${BASE}/blog/ai-voice-agent-missed-calls-booking`, changeFrequency: "monthly", priority: 0.7 },
      { url: `${BASE}/blog/website-seo-aeo-geo-ai-search-guide`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/custom-lms-development-guide-for-us-businesses`, changeFrequency: "monthly", priority: 0.7 },
          { url: `${BASE}/blog/geo-grid-ranking-local-seo-guide`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/ecommerce-automation-for-small-businesses`, changeFrequency: "monthly", priority: 0.7 },
      { url: `${BASE}/blog/google-review-management-for-local-businesses`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/ai-chatbots-for-business-websites`, changeFrequency: "monthly", priority: 0.7 },
      { url: `${BASE}/blog/local-seo-software-for-small-businesses`, changeFrequency: "monthly", priority: 0.7 },
  ];
}
