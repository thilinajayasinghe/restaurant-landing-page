"use client";

import { useEffect, useRef, useState } from "react";

const reviews = [
  {
    quote:
      "Ember doesn't perform fine dining — it means it. Every course arrives with the quiet conviction of something that has been thought about for a very long time, then left alone at exactly the right moment.",
    name: "Fiona Calder",
    title: "The Guardian — Food & Drink",
    year: "2024",
  },
  {
    quote:
      "I've eaten at this table three times and it has never been the same meal twice. That is not inconsistency — that is honesty. Ember tells you what the season is saying. You just have to listen.",
    name: "Marcus Osei",
    title: "Estrellat Fine Dining Guide",
    year: "2023",
  },
  {
    quote:
      "The roe deer course alone is worth crossing a continent for. Lucian Mori has found a language between French classicism and Nordic restraint that no one else is speaking.",
    name: "Cecília Farkas",
    title: "Chef & restaurateur, Budapest",
    year: "2024",
  },
  {
    quote:
      "Somewhere between the frozen pine needle course and the coal-dusted caramel, I stopped thinking about food entirely. I was just there. That's a rare gift.",
    name: "James Whitmore",
    title: "Verified Reservation Guest",
    year: "2025",
  },
];

export default function Reviews() {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  function goTo(index: number) {
    setFading(true);
    setTimeout(() => {
      setCurrent(index);
      setFading(false);
    }, 400);
  }

  useEffect(() => {
    function next() {
      goTo((current + 1) % reviews.length);
    }
    intervalRef.current = setTimeout(next, 6000);
    return () => {
      if (intervalRef.current) clearTimeout(intervalRef.current);
    };
  }, [current]);

  const review = reviews[current];

  return (
    <section
      id="reviews"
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
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(212,160,58,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
          animation: "glowPulse 8s ease-in-out infinite",
        }}
      />

      <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center", position: "relative" }}>
        {/* Section label */}
        <p
          style={{
            fontFamily: "var(--font-josefin), sans-serif",
            fontSize: "0.65rem",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: "3.5rem",
          }}
        >
          What Guests Say
        </p>

        {/* Giant quote mark */}
        <div
          aria-hidden="true"
          style={{
            fontFamily: "var(--font-cinzel), serif",
            fontSize: "8rem",
            lineHeight: 0.6,
            color: "var(--accent)",
            opacity: 0.18,
            marginBottom: "1.5rem",
            userSelect: "none",
            animation: "glowPulse 6s ease-in-out infinite",
          }}
        >
          "
        </div>

        {/* Quote text */}
        <blockquote
          style={{
            fontFamily: "var(--font-josefin), sans-serif",
            fontSize: "clamp(1rem, 2.2vw, 1.35rem)",
            fontWeight: 300,
            fontStyle: "italic",
            color: "var(--text)",
            lineHeight: 1.9,
            letterSpacing: "0.02em",
            maxWidth: "720px",
            margin: "0 auto 2.5rem",
            opacity: fading ? 0 : 1,
            transform: fading ? "translateY(8px)" : "translateY(0)",
            transition: "opacity 0.4s ease, transform 0.4s ease",
          }}
        >
          {review.quote}
        </blockquote>

        {/* Divider */}
        <div
          style={{
            width: "40px",
            height: "1px",
            background: "var(--accent)",
            margin: "0 auto 2rem",
            opacity: 0.5,
          }}
        />

        {/* Reviewer */}
        <div
          style={{
            opacity: fading ? 0 : 1,
            transition: "opacity 0.4s ease",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-cinzel), serif",
              fontSize: "0.9rem",
              letterSpacing: "0.1em",
              color: "var(--text)",
              marginBottom: "0.4rem",
            }}
          >
            {review.name}
          </p>
          <p
            style={{
              fontFamily: "var(--font-josefin), sans-serif",
              fontSize: "0.7rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--muted)",
            }}
          >
            {review.title} · {review.year}
          </p>
        </div>

        {/* Dot navigation */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "0.75rem",
            marginTop: "3rem",
          }}
          role="group"
          aria-label="Review navigation"
        >
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`View review ${i + 1}`}
              aria-current={i === current ? "true" : undefined}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "6px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  display: "block",
                  width: i === current ? "24px" : "6px",
                  height: "1px",
                  backgroundColor: i === current ? "var(--accent)" : "var(--border-accent)",
                  transition: "width 0.4s ease, background-color 0.4s ease",
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
