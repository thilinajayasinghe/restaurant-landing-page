"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const awards = [
  { label: "Michelin", value: "★★ Two Stars" },
  { label: "The Observer", value: "Restaurant of the Year 2023" },
  { label: "Estrellat Guide", value: "Chef to Watch 2022" },
  { label: "Good Food", value: "10 / 10" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el) => {
              el.classList.add("visible");
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{
        backgroundColor: "var(--bg)",
        padding: "clamp(5rem, 10vh, 9rem) clamp(1.5rem, 5vw, 4rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "30%",
          right: "-10%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(212,160,58,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
          animation: "glowPulse 7s ease-in-out infinite",
        }}
      />

      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Section label */}
        <p
          className="reveal"
          style={{
            fontFamily: "var(--font-josefin), sans-serif",
            fontSize: "0.65rem",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: "3rem",
          }}
        >
          Our Story
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(3rem, 6vw, 6rem)",
            alignItems: "start",
          }}
          className="about-grid"
        >
          {/* Image column */}
          <div className="reveal" style={{ position: "relative" }}>
            {/* Chef portrait */}
            <div
              style={{
                aspectRatio: "3/4",
                position: "relative",
                overflow: "hidden",
                border: "1px solid var(--border)",
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&h=1067&fit=crop&crop=center&q=85"
                alt="Chef Lucian Mori in the Ember kitchen"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover", objectPosition: "center top" }}
              />

              {/* Colour-grade overlay — brings photo into the forest-green palette */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to bottom, rgba(13,24,16,0.15) 0%, transparent 40%)",
                  mixBlendMode: "multiply",
                }}
              />

              {/* Bottom gradient for name legibility */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "45%",
                  background:
                    "linear-gradient(to top, rgba(13,24,16,0.95) 0%, rgba(13,24,16,0.4) 60%, transparent 100%)",
                }}
              />

              {/* Chef name overlay */}
              <div
                style={{
                  position: "absolute",
                  bottom: "2rem",
                  left: "2rem",
                  right: "2rem",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-cinzel), serif",
                    fontSize: "1.4rem",
                    fontWeight: 600,
                    color: "var(--text)",
                    letterSpacing: "0.1em",
                    marginBottom: "0.5rem",
                  }}
                >
                  Lucian Mori
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-josefin), sans-serif",
                    fontSize: "0.7rem",
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    color: "var(--accent)",
                  }}
                >
                  Head Chef & Founder
                </p>
              </div>

              {/* Decorative circle */}
              <div
                style={{
                  position: "absolute",
                  top: "2.5rem",
                  right: "2.5rem",
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  border: "1px solid var(--border-accent)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "rgba(13,24,16,0.6)",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-cinzel), serif",
                    fontSize: "0.6rem",
                    letterSpacing: "0.2em",
                    color: "var(--accent)",
                    opacity: 0.9,
                    textAlign: "center",
                    lineHeight: 1.6,
                  }}
                >
                  EMBER<br />★★
                </span>
              </div>
            </div>

            {/* Awards strip below image */}
            <div
              style={{
                marginTop: "2rem",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1px",
                border: "1px solid var(--border)",
              }}
            >
              {awards.map((a, i) => (
                <div
                  key={i}
                  style={{
                    padding: "1.25rem 1.5rem",
                    borderRight: i % 2 === 0 ? "1px solid var(--border)" : "none",
                    borderBottom: i < 2 ? "1px solid var(--border)" : "none",
                    background: "var(--surface)",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-josefin), sans-serif",
                      fontSize: "0.6rem",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "var(--muted)",
                      marginBottom: "0.4rem",
                    }}
                  >
                    {a.label}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-cinzel), serif",
                      fontSize: "0.85rem",
                      color: "var(--accent)",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {a.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Text column */}
          <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem", paddingTop: "1rem" }}>
            <div className="reveal reveal-delay-1">
              <h2
                style={{
                  fontFamily: "var(--font-cinzel), serif",
                  fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                  fontWeight: 400,
                  color: "var(--text)",
                  lineHeight: 1.25,
                  letterSpacing: "0.05em",
                  marginBottom: "1.5rem",
                }}
              >
                Born from the tension<br />between wild and refined
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-josefin), sans-serif",
                  fontSize: "0.95rem",
                  color: "var(--muted)",
                  lineHeight: 1.9,
                  fontWeight: 300,
                }}
              >
                Ember opened in 2019 in a converted Victorian ironworks in East London. The building's original forge still stands in the dining room — a reminder that everything of worth passes through fire first. What started as a popup series exploring wood-fired Nordic techniques has grown into one of London's most quietly celebrated fine dining destinations.
              </p>
            </div>

            <div
              className="reveal reveal-delay-2"
              style={{
                borderLeft: "2px solid var(--accent)",
                paddingLeft: "1.5rem",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-josefin), sans-serif",
                  fontSize: "1rem",
                  fontStyle: "italic",
                  fontWeight: 300,
                  color: "var(--text)",
                  lineHeight: 1.8,
                  letterSpacing: "0.02em",
                }}
              >
                "I cook what the forest offers and what the fire insists on. The menu changes when the seasons demand it — never before."
              </p>
              <p
                style={{
                  marginTop: "1rem",
                  fontFamily: "var(--font-josefin), sans-serif",
                  fontSize: "0.7rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                }}
              >
                — Lucian Mori
              </p>
            </div>

            <div className="reveal reveal-delay-3">
              <p
                style={{
                  fontFamily: "var(--font-josefin), sans-serif",
                  fontSize: "0.95rem",
                  color: "var(--muted)",
                  lineHeight: 1.9,
                  fontWeight: 300,
                }}
              >
                Chef Lucian Mori trained under the late Bernard Guérin in Lyon before spending three years foraging and cooking across Scandinavia. His approach — uncompromising in sourcing, instinctive in technique — has earned Ember two Michelin stars and a reputation for dishes that feel discovered rather than designed.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
