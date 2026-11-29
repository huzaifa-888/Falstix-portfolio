"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

const team = [
  { img: "/sj.jpeg", name: "M. Sibgatullah", role: "Founder", desc: "Specialist in building mobile applications using Flutter and React Native." },
  { img: "/Huzaifa.jpeg", name: "Huzaifa Kaleem", role: "Web Developer", desc: "Expert in crafting responsive and high-performance websites using React and Node.js." },
  { img: "/bs.jpeg", name: "Basit Hassan", role: "Digital Marketing", desc: "Basit Hassan is a Digital Marketing Specialist with expertise in Social Media Marketing, Paid Advertising, and Google Business Profile (GBP) Management. I help businesses increase their online visibility, generate quality leads, and grow through data-driven marketing strategies and effective digital solutions." },
  { img: "/asad.jpeg", name: "Asad", role: "Video Editor & YouTube Automation", desc: "Creative video editor specializing in cinematic edits, motion graphics, and storytelling. Expert in YouTube automation and channel growth strategies." },

  // NEW VIDEO EDITOR
  { img: "/ch.jpeg", name: "Ch.Rayan", role: "Video Editor", desc: "Podcast to Shorts specialist | Raw footage to engaging videos | Short Reels editing expert with a keen eye for storytelling and pacing." },

  { img: "/arslan.jpg", name: "Arslan Rehmat", role: "Marketing & Ads Specialist", desc: "Experienced in running targeted ad campaigns, managing social media marketing." },
];

export default function Team() {
  const n = team.length;
  const [active, setActive] = useState(0);
  const [moving, setMoving] = useState(false);

  const paused = useRef(false);
  const drag = useRef({ x: 0, down: false, moved: false });
  const moveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  );

  // short "motion" flag -> side cards get a tiny blur while sliding (like the video)
  const flashMoving = useCallback(() => {
    setMoving(true);
    if (moveTimer.current) clearTimeout(moveTimer.current);
    moveTimer.current = setTimeout(() => setMoving(false), 550);
  }, []);

  const step = useCallback(
    (d: number) => {
      setActive((a) => (((a + d) % n) + n) % n);
      flashMoving();
    },
    [n, flashMoving]
  );

  const goTo = (i: number) => {
    setActive(i);
    flashMoving();
  };

  // autoplay (pauses on hover / drag, off for reduced-motion users)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!paused.current) step(1);
    }, 4500);
    return () => clearInterval(id);
  }, [step]);

  useEffect(() => {
    return () => {
      if (moveTimer.current) clearTimeout(moveTimer.current);
    };
  }, []);

  // ---- drag / swipe ----
  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, down: true, moved: false };
    paused.current = true;
  };
  const onMove = (e: React.PointerEvent) => {
    if (drag.current.down && Math.abs(e.clientX - drag.current.x) > 6) {
      drag.current.moved = true;
    }
  };
  const endDrag = (e: React.PointerEvent) => {
    if (!drag.current.down) return;
    const dx = e.clientX - drag.current.x;
    drag.current.down = false;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  };

  return (
    <section className="page-section">
      <div className="section-wrap">
        <div className="reveal section-head">
          <div className="section-tag">The People</div>
          <h2 className="section-title">Meet Our <span>Team</span></h2>
          <p className="section-subtitle">Talented individuals who bring ideas to life with skill and passion.</p>
        </div>

        <div className="reveal">
          <div
            className={`tc-stage${moving ? " moving" : ""}`}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Team members"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerEnter={() => (paused.current = true)}
            onPointerLeave={(e) => {
              endDrag(e);
              paused.current = false;
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") step(-1);
              if (e.key === "ArrowRight") step(1);
            }}
          >
            {/* Blurred ambient glow that follows the active photo */}
            <div className="tc-glows" aria-hidden>
              <div className="tc-pink" />
              {team.map((m, i) => (
                <div
                  key={m.name}
                  className={`tc-glow${i === active ? " on" : ""}`}
                  style={{ backgroundImage: `url(${m.img})` }}
                />
              ))}
            </div>

            {team.map((m, i) => {
              // shortest signed distance from the active card (loops around)
              let o = i - active;
              if (o > n / 2) o -= n;
              if (o < -n / 2) o += n;
              const abs = Math.abs(o);

              return (
                <article
                  key={m.name}
                  className={`tc-card${o === 0 ? " active" : ""}`}
                  data-far={abs >= 2 ? "1" : undefined}
                  aria-hidden={o !== 0}
                  style={
                    {
                      "--o": o,
                      "--a": abs,
                      zIndex: 10 - abs,
                      pointerEvents: abs > 2 ? "none" : "auto",
                    } as CSSProperties
                  }
                  onClick={() => {
                    if (drag.current.moved) return;
                    if (o !== 0) step(o);
                  }}
                >
                  <div className="tc-photo">
                    <Image
                      src={m.img}
                      alt={m.name}
                      fill
                      sizes="(max-width: 640px) 250px, 320px"
                      draggable={false}
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div className="tc-body">
                    <div className="team-role">{m.role}</div>
                    <div className="team-name">{m.name}</div>
                    <div className="team-desc tc-desc">{m.desc}</div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Controls */}
          <div className="tc-controls">
            <button
              type="button"
              className="tc-btn"
              aria-label="Previous member"
              onClick={() => step(-1)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
            </button>
            <div className="tc-dots">
              {team.map((m, i) => (
                <button
                  key={m.name}
                  type="button"
                  aria-label={`Show ${m.name}`}
                  className={`tc-dot${i === active ? " on" : ""}`}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
            <button
              type="button"
              className="tc-btn"
              aria-label="Next member"
              onClick={() => step(1)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .tc-stage {
          position: relative;
          height: 540px;
          margin-top: 24px;
          overflow: hidden;
          touch-action: pan-y;
          user-select: none;
          -webkit-user-select: none;
          cursor: grab;
          outline: none;
        }
        .tc-stage:active {
          cursor: grabbing;
        }

        /* ---------- ambient glow ---------- */
        .tc-glows {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        .tc-pink {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 640px;
          height: 640px;
          transform: translate(-50%, -50%);
          background: radial-gradient(
            closest-side,
            rgba(247, 37, 133, 0.28),
            transparent 70%
          );
        }
        .tc-glow {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 440px;
          height: 440px;
          margin: -220px 0 0 -220px;
          border-radius: 50%;
          background-size: cover;
          background-position: center;
          filter: blur(70px) saturate(1.6);
          opacity: 0;
          transition: opacity 0.9s ease;
        }
        .tc-glow.on {
          opacity: 0.5;
        }

        /* ---------- cards ---------- */
        .tc-card {
          --step: 310px;
          position: absolute;
          left: 50%;
          top: 50%;
          width: 320px;
          height: 480px;
          margin: -240px 0 0 -160px;
          display: flex;
          flex-direction: column;
          border-radius: 28px;
          overflow: hidden;
          background: rgba(14, 14, 20, 0.88);
          border: 1px solid rgba(255, 255, 255, 0.1);
          transform: translateX(calc(var(--o) * var(--step)))
            scale(calc(1 - var(--a) * 0.16));
          opacity: calc(1 - var(--a) * 0.4);
          filter: brightness(0.7);
          will-change: transform, opacity;
          transition:
            transform 0.7s cubic-bezier(0.22, 0.8, 0.24, 1),
            opacity 0.7s ease,
            filter 0.5s ease,
            box-shadow 0.5s ease,
            border-color 0.5s ease;
        }
        .tc-card.active {
          filter: none;
          border-color: rgba(247, 37, 133, 0.55);
          box-shadow: 0 30px 80px rgba(247, 37, 133, 0.25);
        }
        .tc-stage.moving .tc-card:not(.active) {
          filter: brightness(0.7) blur(2px);
        }

        .tc-photo {
          position: relative;
          height: 250px;
          margin: 12px;
          border-radius: 20px;
          overflow: hidden;
          flex-shrink: 0;
        }
        .tc-body {
          padding: 4px 22px 22px;
          text-align: center;
          flex: 1;
          min-height: 0;
          overflow: hidden;
        }
        .tc-desc {
          display: -webkit-box;
          -webkit-line-clamp: 5;
          -webkit-box-orient: vertical;
          overflow: hidden;
          font-size: 0.88rem;
          line-height: 1.55;
          opacity: 0.8;
          margin-top: 8px;
        }

        /* ---------- controls ---------- */
        .tc-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          margin-top: 22px;
        }
        .tc-btn {
          width: 46px;
          height: 46px;
          border-radius: 50%;
          border: 2px solid rgba(247, 37, 133, 0.5);
          background: rgba(0, 0, 0, 0.4);
          color: #f72585;
          cursor: pointer;
          display: grid;
          place-items: center;
          transition:
            background 0.2s ease,
            color 0.2s ease;
        }
        .tc-btn:hover {
          background: #f72585;
          color: #000;
        }
        .tc-dots {
          display: flex;
          gap: 8px;
          align-items: center;
        }
        .tc-dot {
          width: 8px;
          height: 8px;
          padding: 0;
          border: none;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.25);
          cursor: pointer;
          transition:
            width 0.3s ease,
            background 0.3s ease;
        }
        .tc-dot.on {
          width: 26px;
          background: #f72585;
        }

        /* ---------- mobile ---------- */
        @media (max-width: 640px) {
          .tc-stage {
            height: 500px;
          }
          .tc-glow {
            width: 280px;
            height: 280px;
            margin: -140px 0 0 -140px;
            filter: blur(45px) saturate(1.5);
          }
          .tc-pink {
            width: 420px;
            height: 420px;
          }
          .tc-card {
            --step: 215px;
            width: 250px;
            height: 450px;
            margin: -225px 0 0 -125px;
            opacity: calc(1 - var(--a) * 0.6);
          }
          .tc-card[data-far] {
            pointer-events: none !important;
          }
          .tc-photo {
            height: 220px;
          }
          .tc-stage.moving .tc-card:not(.active) {
            filter: brightness(0.7);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .tc-card,
          .tc-glow {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}