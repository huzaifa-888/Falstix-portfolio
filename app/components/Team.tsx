import Image from "next/image";

const team = [
  { img: "/team-sj.jpg", name: "M. Sibgatullah", role: "Founder", desc: "Specialist in building mobile applications using Flutter and React Native." },
  { img: "/team-Huzaifa.jpg", name: "Huzaifa Kaleem", role: "Web Developer", desc: "Expert in crafting responsive and high-performance websites using React and Node.js." },
  { img: "/team-bs.jpg", name: "Basit Hassan", role: "Digital Marketing", desc: "Digital marketing specialist in social media marketing, paid advertising and Google Business Profile management. Helps businesses get visible, generate quality leads and grow with data-driven strategies." },
  { img: "/team-asad.jpg", name: "Asad", role: "Video Editor & YouTube Automation", desc: "Creative video editor specializing in cinematic edits, motion graphics and storytelling. Expert in YouTube automation and channel growth." },
  { img: "/team-ch.jpg", name: "Ch. Rayan", role: "Video Editor", desc: "Podcast-to-Shorts specialist who turns raw footage into engaging videos, with a keen eye for storytelling and pacing." },
  { img: "/team-arslan.jpg", name: "Arslan Rehmat", role: "Marketing & Ads Specialist", desc: "Experienced in running targeted ad campaigns and managing social media marketing." },
];

export default function Team() {
  return (
    <section id="team" className="section">
      <div className="container">
        <div className="head" data-r>
          <span className="eyebrow">The people</span>
          <h2 className="h2">Meet our <em>team</em></h2>
          <p className="lead">Talented people who bring ideas to life with skill and passion.</p>
        </div>
        <div className="grid-3">
          {team.map((m, i) => (
            <article key={m.name} className="card tm" data-r style={{ "--i": i % 3 } as React.CSSProperties}>
              <div className="tm-img" style={{ background: "#1d1925" }}>
                <Image src={m.img} alt={m.name} fill sizes="(max-width: 600px) 90vw, (max-width: 960px) 45vw, 370px" />
              </div>
              <div className="tm-body">
                <h3>{m.name}</h3>
                <div className="role">{m.role}</div>
                <p>{m.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
