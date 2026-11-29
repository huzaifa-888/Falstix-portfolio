import Image from "next/image";
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "./icons";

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
      <footer className="footer">
        <div className="container">
          <div className="f-grid">
            <div className="f-brand">
              <Image src="/logo.png" alt="Falestix Tech Solutions" width={720} height={189} />
              <p>A USA-registered, creative and technology-driven studio specializing in modern digital experiences.</p>
              <div className="socials">
                {socials.map(({ Icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon width={18} height={18} /></a>
                ))}
              </div>
            </div>
            <div className="f-col">
              <h4>Pages</h4>
              {pages.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
            </div>
            <div className="f-col">
              <h4>Services</h4>
              {services.map((s) => <a key={s} href="#services">{s}</a>)}
            </div>
          </div>
          <div className="f-bottom">
            <span>© {new Date().getFullYear()} Falestix. All rights reserved.</span>
            <span>Registered in the <em>United States</em></span>
          </div>
        </div>
      </footer>
      <a className="wa" href="https://wa.me/447988575388?text=Hello%20Falestix!%20I'd%20like%20to%20inquire%20about%20your%20services." target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><WhatsAppIcon width={28} height={28} /></a>
    </>
  );
}