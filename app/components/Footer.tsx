import Image from "next/image";

const pages = [["home", "Home"], ["services", "Services"], ["projects", "Projects"], ["team", "Team"], ["about", "About us"], ["contact", "Contact"]];
const services = ["Web Development", "App Development", "Flutter Apps", "WordPress", "Video Editing"];
// Replace "#" with your real social page links.
const socials = [
  { className: "fa-brands fa-facebook-f", href: "#", label: "Facebook" },
  { className: "fa-brands fa-instagram", href: "#", label: "Instagram" },
  { className: "fa-brands fa-linkedin-in", href: "#", label: "LinkedIn" },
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
                {socials.map(({ className, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}><i className={className} aria-hidden="true" /></a>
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
            <span>Â© {new Date().getFullYear()} Falestix. All rights reserved.</span>
            <span>Registered in the <em>United States</em></span>
          </div>
        </div>
      </footer>
      <a className="wa" href="https://wa.me/447988575388?text=Hello%20Falestix!%20I'd%20like%20to%20inquire%20about%20your%20services." target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><i className="fa-brands fa-whatsapp" aria-hidden="true" /></a>
    </>
  );
}

