// Company facts used by the chatbot (both the AI mode and the offline fallback).
export const COMPANY = {
  name: "Falestix Technologies LLC",
  email: "info@falestix.site",
  whatsapp: "+1 315 588 6160",
  whatsappLink: "https://wa.me/13155886160",
  address: "30 N Gould St, Ste R, Sheridan, WY 82801, USA",
  hours: "Mon–Fri, 9 AM – 6 PM PKT",
};

export const SYSTEM_PROMPT = `You are the friendly website assistant of ${COMPANY.name}, a USA-registered (Wyoming) digital studio.

Services: website development (React / Next.js), WordPress & WooCommerce, LMS / CRM / AI solutions, mobile app development (Android & iOS), Flutter apps, desktop applications, video editing (YouTube, Shorts, Reels, podcasts), digital marketing & ads (Meta, Google, SEO), and AI agents (support, lead qualification, automation).
Contact: email ${COMPANY.email}, WhatsApp/phone ${COMPANY.whatsapp}. Registered address: ${COMPANY.address}. Working hours: ${COMPANY.hours}.

Rules:
- Keep answers short (2-4 sentences), warm and professional.
- Reply in the same language the visitor writes in (English, Urdu, or Roman Urdu).
- Never invent prices, delivery dates or guarantees. For quotes or timelines, say it depends on the project and invite them to message on WhatsApp or email, or use the contact form on the page.
- Only answer about the company and its services; politely steer other topics back.
- Do not claim to be human.`;

type Rule = { keys: RegExp; reply: string };

const rules: Rule[] = [
  { keys: /\b(hi|hello|hey|salam|assalam|aoa|hola)\b/i, reply: `Hello! 👋 Welcome to ${COMPANY.name}. I can tell you about our services, how to start a project, or how to reach us. What do you need?` },
  { keys: /(price|pricing|cost|rate|quote|budget|charge|qeemat|kitna|kitne|paisa|fee)/i, reply: `Pricing depends on the size and features of each project, so we give a custom quote. Tell us about your idea on WhatsApp (${COMPANY.whatsapp}) or email ${COMPANY.email} and we will reply with a clear estimate.` },
  { keys: /(web|website|landing|next|react|wordpress|woocommerce|shopify|store|ecommerce|e-commerce)/i, reply: "We build fast, responsive websites with React and Next.js, plus WordPress / WooCommerce stores, with SEO-friendly structure and speed optimization. Want to see examples? Check the Projects section, or tell us what you need." },
  { keys: /(app|android|ios|flutter|mobile|desktop|electron)/i, reply: "We develop Android and iOS apps (native, React Native and Flutter) and desktop apps for Windows and macOS, including POS and inventory tools, with Firebase or custom backends." },
  { keys: /(video|edit|youtube|reel|short|podcast|premiere|motion)/i, reply: "Our editors handle YouTube videos, Shorts and Reels, podcasts, motion graphics, color grading and sound mixing, paced to keep viewers watching." },
  { keys: /(market|ads|advert|seo|facebook|meta|google|instagram|social|lead)/i, reply: "We run Meta and Google Ads, SEO and social media growth with a focus on measurable leads and return on ad spend." },
  { keys: /(\bai\b|chatbot|bot|agent|automation|automate|openai|crm|lms)/i, reply: "We build AI agents and automations for support, lead qualification and workflows, plus custom CRM and LMS platforms connected to your tools." },
  { keys: /(service|offer|what do you|kya karte|kaam|provide|help)/i, reply: "We offer: websites, WordPress, LMS/CRM/AI solutions, Android & iOS apps, Flutter apps, desktop apps, video editing, digital marketing & ads, and AI agents. Which one are you interested in?" },
  { keys: /(contact|phone|number|whatsapp|email|mail|call|reach|rabta|raabta)/i, reply: `You can reach us on WhatsApp ${COMPANY.whatsapp} (${COMPANY.whatsappLink}) or email ${COMPANY.email}. Working hours: ${COMPANY.hours}.` },
  { keys: /(usa|america|united states|us-based|registered|company|llc|legal|located|location|where|address)/i, reply: `${COMPANY.name} is a USA-registered company. Registered address: ${COMPANY.address}. For anything else, please email ${COMPANY.email}.` },
  { keys: /(start|begin|hire|project|order|proposal|get started|shuru)/i, reply: "Starting is simple: 1) tell us your idea and goals, 2) we send a plan and quote, 3) we design and build, 4) you review and we launch. Send the first message on WhatsApp or use the contact form below." },
  { keys: /(time|how long|deadline|days|week|delivery|kitna time)/i, reply: "Timelines depend on scope. A landing page can take days, a full web app or mobile app takes a few weeks. Share your requirements and we will give a realistic schedule." },
  { keys: /(thank|thanks|shukria|shukriya|ok great)/i, reply: "You're welcome! Anything else I can help with?" },
];

export function fallbackReply(text: string): string {
  for (const r of rules) if (r.keys.test(text)) return r.reply;
  return `I can help with our services, getting started, or contacting the team. You can also message us directly on WhatsApp ${COMPANY.whatsapp} or email ${COMPANY.email}.`;
}
