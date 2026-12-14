import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "./icons";

const pages = [["home", "Home"], ["services", "Services"], ["projects", "Projects"], ["team", "Team"], ["about", "About us"], ["contact", "Contact"]];
const services = ["Web Development", "App Development", "Flutter Apps", "WordPress", "Video Editing"];
// Replace "#" with your real social page links.
const socials = [
  { Icon: FacebookIcon, href: "#", label: "Facebook" },
  { Icon: InstagramIcon, href: "#", label: "Instagram" },
  { Icon: LinkedInIcon, href: "#", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <>
      <style>{`.f-contact{margin-top:18px;display:grid;gap:9px}.f-contact li{display:flex;gap:10px;align-items:flex-start;font-size:.9rem}.f-contact svg{flex-shrink:0;margin-top:3px;color:#ff7ab8}.f-contact a:hover{color:#fff}`}</style>
      <footer className="footer">
        <div className="container">
          <div className="f-grid">
            <div className="f-brand">
              <Image src="/logo.png" alt="Falestix Tech Solutions" width={720} height={189} />
              <p>Falestix Technologies LLC, a USA-registered studio specializing in modern digital experiences.</p>
              <ul className="f-contact">
                <li><Mail size={16} /><a href="mailto:info@falestix.site">info@falestix.site</a></li>
                <li><Phone size={16} /><a href="tel:+13155886160">+1 315 588 6160</a></li>
                <li><MapPin size={16} />30 N Gould St, Ste R, Sheridan, WY 82801, USA</li>
              </ul>
              <div className="socials">
                {socials.map(({ Icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon width={18} height={18} /></a>
                ))}
              </div>
            </div>
            <div className="f-col">
              <h4>Pages</h4>
              {pages.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
              <a href="/blog">Blog</a>
            </div>
            <div className="f-col">
              <h4>Services</h4>
              {services.map((s) => <a key={s} href="#services">{s}</a>)}
          <a href="/services/nextjs-web-development">Next.js Web Development</a>
          <a href="/services/flutter-app-development">Flutter App Development</a>
          <a href="/services/ai-chatbot-development">AI Chatbot Development</a>
              <a href="/services/wordpress-woocommerce-development">WordPress & WooCommerce Development</a>
            </div>
          </div>
          <div className="f-bottom">
            <span>© {new Date().getFullYear()} Falestix Technologies LLC. All rights reserved.</span>
            <span>Registered in <em>Wyoming, USA</em></span>
          </div>
        </div>
      </footer>
    </>
  );
}
