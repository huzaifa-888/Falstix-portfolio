"use client";

import { useState } from "react";
import { Clock, Mail, MapPin } from "lucide-react";
import { WhatsAppIcon } from "./icons";

// Digits only, with country code (no + or spaces). Form messages open in WhatsApp.
const WHATSAPP_NUMBER = "13155886160";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return setStatus("err");
    const text = `New message from website:\n\nName: ${name}\nEmail: ${email}\nMessage: ${message}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setStatus("ok");
    setName(""); setEmail(""); setMessage("");
  };

  return (
    <section id="contact" className="section dark">
      <div className="container">
        <div className="head" data-r>
          <span className="eyebrow">Get in touch</span>
          <h2 className="h2">Let&apos;s build something <em>great</em></h2>
          <p className="lead">Have a project in mind or a question? Send a message and we&apos;ll get back to you soon.</p>
        </div>
        <div className="contact">
          <div className="c-info" data-r>
            <a className="c-card" href="mailto:info@falestix.site"><div className="c-ico"><Mail size={22} /></div><div><b>Email</b><span>info@falestix.site</span></div></a>
            <a className="c-card" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"><div className="c-ico"><WhatsAppIcon width={22} height={22} /></div><div><b>WhatsApp</b><span>+1 315 588 6160</span></div></a>
            <div className="c-card"><div className="c-ico"><MapPin size={22} /></div><div><b>Registered address</b><span>Falestix Technologies LLC, 30 N Gould St, Ste R, Sheridan, WY 82801, USA</span></div></div>
            <div className="c-card"><div className="c-ico"><Clock size={22} /></div><div><b>Working hours</b><span>Mon–Fri, 9 AM – 6 PM PKT</span></div></div>
          </div>

          <form className="form" onSubmit={submit} data-r style={{ "--i": 1 } as React.CSSProperties} noValidate>
            <h3>Send a message</h3>
            <p>Your message opens in WhatsApp so we can reply quickly.</p>
            <div className="field"><label htmlFor="c-name">Your name</label><input id="c-name" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" /></div>
            <div className="field"><label htmlFor="c-email">Email address</label><input id="c-email" className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" autoComplete="email" /></div>
            <div className="field"><label htmlFor="c-msg">Message</label><textarea id="c-msg" className="input" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us about your project…" /></div>
            <button className="btn btn-primary" type="submit">Send message</button>
            {status === "ok" && <p className="form-msg ok" role="status">Thanks! WhatsApp opened with your message, just press send.</p>}
            {status === "err" && <p className="form-msg err" role="alert">Please fill in your name, email and message.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
