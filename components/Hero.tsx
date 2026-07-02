"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));
    async function animate() {
      await delay(300);
      if (titleRef.current) {
        titleRef.current.style.opacity = "1";
        titleRef.current.style.letterSpacing = "0.35em";
      }
      await delay(600);
      if (subRef.current) {
        subRef.current.style.opacity = "1";
        subRef.current.style.transform = "translateY(0)";
      }
      await delay(400);
      if (ctaRef.current) {
        ctaRef.current.style.opacity = "1";
        ctaRef.current.style.transform = "translateY(0)";
      }
    }
    animate();
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        height: "100vh",
        minHeight: "600px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        backgroundColor: "var(--bg)",
      }}
    >
      {/* Background photograph — dark restaurant interior with warm fire light */}
      <Image
        src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=1080&fit=crop&crop=center&q=85"
        alt=""
        fill
        priority
        aria-hidden="true"
        style={{ objectFit: "cover", objectPosition: "center" }}
      />

      {/* Dark overlay to preserve text legibility and maintain brand palette */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(13, 24, 16, 0.68)",
          zIndex: 1,
        }}
      />

      {/* Amber glow — fire atmosphere rising from below */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          background: "radial-gradient(ellipse 60% 45% at 50% 85%, rgba(212, 160, 58, 0.18) 0%, transparent 70%)",
          animation: "glowPulse 5s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />

      {/* Vignette */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          background:
            "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 35%, rgba(13, 24, 16, 0.9) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 20,
          textAlign: "center",
          padding: "0 1.5rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1.5rem",
        }}
      >
        {/* Eyebrow */}
        <p
          style={{
            fontFamily: "var(--font-josefin), sans-serif",
            fontSize: "0.7rem",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            color: "var(--accent)",
            opacity: 0.9,
          }}
        >
          Est. 2019 · London
        </p>

        {/* Main title */}
        <h1
          ref={titleRef}
          style={{
            fontFamily: "var(--font-cinzel), serif",
            fontSize: "clamp(4rem, 14vw, 10rem)",
            fontWeight: 700,
            letterSpacing: "0.6em",
            color: "var(--text)",
            opacity: 0,
            transition: "opacity 1.2s ease, letter-spacing 1.6s cubic-bezier(0.22, 1, 0.36, 1)",
            lineHeight: 1,
            paddingRight: "0.6em",
          }}
        >
          EMBER
        </h1>

        {/* Divider */}
        <div
          aria-hidden="true"
          style={{
            width: "120px",
            height: "1px",
            background:
              "linear-gradient(to right, transparent, var(--accent), transparent)",
            opacity: 0.7,
          }}
        />

        {/* Subtitle */}
        <p
          ref={subRef}
          style={{
            fontFamily: "var(--font-josefin), sans-serif",
            fontSize: "clamp(0.7rem, 1.5vw, 0.85rem)",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "var(--muted)",
            opacity: 0,
            transform: "translateY(14px)",
            transition: "opacity 1s ease, transform 1s ease",
            maxWidth: "400px",
            lineHeight: 2,
          }}
        >
          A Seven-Course Tasting Experience
          <br />
          Where Fire Meets the Forest
        </p>

        {/* CTAs */}
        <div
          ref={ctaRef}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1rem",
            opacity: 0,
            transform: "translateY(14px)",
            transition: "opacity 1s ease, transform 1s ease",
            marginTop: "1rem",
          }}
        >
          <a
            href="#booking"
            style={{
              fontFamily: "var(--font-josefin), sans-serif",
              fontSize: "0.75rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              fontWeight: 400,
              color: "var(--bg)",
              backgroundColor: "var(--accent)",
              padding: "1rem 2.5rem",
              textDecoration: "none",
              display: "inline-block",
              transition: "background-color 0.3s ease, transform 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--accent-light)";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "var(--accent)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Reserve a Table
          </a>
          <a
            href="#menu"
            style={{
              fontFamily: "var(--font-josefin), sans-serif",
              fontSize: "0.7rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--muted)",
              textDecoration: "none",
              borderBottom: "1px solid transparent",
              transition: "color 0.3s ease, border-color 0.3s ease",
              paddingBottom: "2px",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "var(--accent)";
              e.currentTarget.style.borderBottomColor = "var(--accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "var(--muted)";
              e.currentTarget.style.borderBottomColor = "transparent";
            }}
          >
            View the Menu
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          opacity: 0.45,
          zIndex: 20,
        }}
        aria-hidden="true"
      >
        <span
          style={{
            fontFamily: "var(--font-josefin), sans-serif",
            fontSize: "0.6rem",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "var(--muted)",
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: "1px",
            height: "40px",
            background:
              "linear-gradient(to bottom, var(--accent), transparent)",
            animation: "glowPulse 2s ease-in-out infinite",
          }}
        />
      </div>
    </section>
  );
}
