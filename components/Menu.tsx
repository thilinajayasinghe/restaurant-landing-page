"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const courses = [
  {
    number: "I",
    label: "Amuse-Bouche",
    dish: "Birch Sap & Smoked Trout",
    description:
      "A single cold bite: cured trout roe on a wafer of birch charcoal, finished with a few drops of birch sap reduction and frozen dill oil. Sets the palette for everything that follows.",
    note: "Paired with: Sparkling water or house kefir",
    image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=700&h=900&fit=crop&crop=center&q=85",
    imageAlt: "Elegant small amuse-bouche on a dark slate",
  },
  {
    number: "II",
    label: "First Course",
    dish: "Charred Leek, Aged Goat's Curd & Wild Garlic",
    description:
      "Young leeks roasted over open coals until the outer leaves are completely black. The interior: silky, smoky, sweet. Served with a pressed goat's curd aged twelve weeks, wild garlic oil, and hazelnut dust.",
    note: "Wine: 2021 Grüner Veltliner, Loimer — Kamptal, Austria",
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=700&h=900&fit=crop&crop=center&q=85",
    imageAlt: "Charred leeks with herb oil on a white plate",
  },
  {
    number: "III",
    label: "Second Course",
    dish: "Line-Caught Turbot, Kelp Butter & Sea Purslane",
    description:
      "Wild turbot from the Cornish coast, basted continuously in a kelp-and-cultured-butter emulsion over a low flame. Served with sea purslane, pickled mussel brine, and a nage made from the fish's own bones.",
    note: "Wine: 2020 Chablis Premier Cru 'Montée de Tonnerre', Raveneau",
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=700&h=900&fit=crop&crop=center&q=85",
    imageAlt: "Perfectly seared turbot fillet with butter sauce",
  },
  {
    number: "IV",
    label: "Main Course",
    dish: "Wood-Roasted Aged Roe Deer, Fermented Blackberry & Coal Oil",
    description:
      "Roe deer from the Scottish Highlands, dry-aged seven days and then roasted whole over an open birchwood fire. Rested thirty minutes. Served with a blackberry and bone marrow jus fermented three weeks, smoked root vegetables, and coal oil.",
    note: "Wine: 2018 Barolo 'Vigna Rionda', Guido Porro — Serralunga d'Alba",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8517f9f29?w=700&h=900&fit=crop&crop=center&q=85",
    imageAlt: "Wood-roasted venison with dark berry sauce on a dark plate",
  },
  {
    number: "V",
    label: "Pre-Dessert",
    dish: "Frozen Pine Needle & Meadowsweet",
    description:
      "A palate reset. Pine needle granita with a meadowsweet yoghurt, served in a hand-thrown ceramic bowl that has been warmed. The contrast between vessel and contents is the point.",
    note: "No pairing — this one belongs to itself",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=700&h=900&fit=crop&crop=center&q=85",
    imageAlt: "Pale green granita in a ceramic bowl",
  },
  {
    number: "VI",
    label: "Dessert",
    dish: "Dark Rye, Heather Honey & Smoked Chocolate",
    description:
      "A tart of aged dark rye pastry filled with a ganache of 72% Peruvian chocolate smoked over cherry wood, topped with heather honey from Dartmoor, and a quenelle of buttermilk ice cream.",
    note: "Wine: 2017 Rutherglen Muscat, Campbells — Victoria, Australia",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700&h=900&fit=crop&crop=center&q=85",
    imageAlt: "Dark chocolate tart with honey glaze and cream",
  },
  {
    number: "VII",
    label: "Mignardises",
    dish: "Ember Chocolates & Rosehip Tea",
    description:
      "Three small confections: a coal-dusted caramel, a lemon verbena pâte de fruit, and a dark chocolate ember filled with Douglas fir reduction. Served with rosehip tea foraged from Hampstead Heath.",
    note: "The end, or the beginning of the next visit",
    image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=700&h=900&fit=crop&crop=center&q=85",
    imageAlt: "Artisan chocolate confections on dark slate",
  },
];

export default function Menu() {
  const [activeCourse, setActiveCourse] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const courseRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = courseRefs.current.indexOf(entry.target as HTMLDivElement);
            if (index !== -1) setActiveCourse(index);
          }
        });
      },
      { threshold: 0.5, rootMargin: "-20% 0px -20% 0px" }
    );

    courseRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="menu"
      ref={sectionRef}
      style={{
        backgroundColor: "var(--surface)",
        position: "relative",
      }}
    >
      {/* Section header */}
      <div
        style={{
          padding: "clamp(5rem, 10vh, 8rem) clamp(1.5rem, 5vw, 4rem) 0",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-josefin), sans-serif",
            fontSize: "0.65rem",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: "1.5rem",
          }}
        >
          The Menu
        </p>
        <h2
          style={{
            fontFamily: "var(--font-cinzel), serif",
            fontSize: "clamp(1.8rem, 4vw, 3rem)",
            fontWeight: 400,
            color: "var(--text)",
            letterSpacing: "0.05em",
            lineHeight: 1.2,
            maxWidth: "600px",
            marginBottom: "1rem",
          }}
        >
          Seven Courses.<br />One Sitting.
        </h2>
        <p
          style={{
            fontFamily: "var(--font-josefin), sans-serif",
            fontSize: "0.9rem",
            color: "var(--muted)",
            lineHeight: 1.9,
            maxWidth: "480px",
            fontWeight: 300,
          }}
        >
          Our tasting menu changes with the seasons. What you see below is the current programme — subject to the morning's delivery and the chef's instinct.
        </p>
        <div
          style={{
            marginTop: "1.5rem",
            display: "flex",
            gap: "2rem",
            flexWrap: "wrap",
          }}
        >
          {[
            { label: "Menu", value: "£145 per person" },
            { label: "Wine Pairing", value: "+£85" },
            { label: "Duration", value: "3 – 4 hours" },
          ].map((item) => (
            <div key={item.label}>
              <p
                style={{
                  fontFamily: "var(--font-josefin), sans-serif",
                  fontSize: "0.6rem",
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "var(--muted)",
                  marginBottom: "0.3rem",
                }}
              >
                {item.label}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-cinzel), serif",
                  fontSize: "0.95rem",
                  color: "var(--accent)",
                  letterSpacing: "0.05em",
                }}
              >
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Sticky course progress bar */}
      <div
        className="course-progress"
        style={{
          position: "sticky",
          top: "0px",
          zIndex: 30,
          padding: "1.25rem clamp(1.5rem, 5vw, 4rem)",
          backgroundColor: "rgba(22, 34, 18, 0.96)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          gap: "0.5rem",
          alignItems: "center",
          overflowX: "auto",
        }}
      >
        {courses.map((c, i) => (
          <button
            key={i}
            onClick={() => courseRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" })}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.25rem 0.75rem",
              whiteSpace: "nowrap",
            }}
          >
            <span
              style={{
                width: "20px",
                height: "20px",
                borderRadius: "50%",
                border: `1px solid ${i === activeCourse ? "var(--accent)" : "var(--border)"}`,
                backgroundColor: i === activeCourse ? "var(--accent)" : "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.3s ease",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-cinzel), serif",
                  fontSize: "0.55rem",
                  color: i === activeCourse ? "var(--bg)" : "var(--muted)",
                  letterSpacing: 0,
                }}
              >
                {c.number}
              </span>
            </span>
            <span
              style={{
                fontFamily: "var(--font-josefin), sans-serif",
                fontSize: "0.65rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: i === activeCourse ? "var(--text)" : "var(--muted)",
                transition: "color 0.3s ease",
              }}
            >
              {c.label}
            </span>
          </button>
        ))}
      </div>

      {/* Courses */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 clamp(1.5rem, 5vw, 4rem)" }}>
        {courses.map((course, i) => (
          <div
            key={i}
            ref={(el) => { courseRefs.current[i] = el; }}
            style={{
              minHeight: "70vh",
              display: "flex",
              alignItems: "center",
              gap: "clamp(2rem, 4vw, 4rem)",
              padding: "clamp(4rem, 8vh, 6rem) 0",
              borderBottom: i < courses.length - 1 ? "1px solid var(--border)" : "none",
              position: "relative",
            }}
          >
            {/* Course number — large decorative */}
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "-1rem",
                top: "50%",
                transform: "translateY(-50%)",
                fontFamily: "var(--font-cinzel), serif",
                fontSize: "clamp(5rem, 12vw, 10rem)",
                fontWeight: 700,
                color: "var(--border)",
                lineHeight: 1,
                userSelect: "none",
                pointerEvents: "none",
                letterSpacing: "-0.02em",
              }}
            >
              {course.number}
            </span>

            {/* Text content */}
            <div style={{ flex: 1, paddingLeft: "clamp(2rem, 6vw, 5rem)", position: "relative", minWidth: 0 }}>
              <p
                style={{
                  fontFamily: "var(--font-josefin), sans-serif",
                  fontSize: "0.65rem",
                  letterSpacing: "0.35em",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                  marginBottom: "1.25rem",
                }}
              >
                {course.label}
              </p>
              <h3
                style={{
                  fontFamily: "var(--font-cinzel), serif",
                  fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                  fontWeight: 400,
                  color: "var(--text)",
                  lineHeight: 1.3,
                  letterSpacing: "0.03em",
                  marginBottom: "1.75rem",
                }}
              >
                {course.dish}
              </h3>
              <div
                style={{
                  width: "40px",
                  height: "1px",
                  backgroundColor: "var(--accent)",
                  marginBottom: "1.75rem",
                  opacity: 0.6,
                }}
              />
              <p
                style={{
                  fontFamily: "var(--font-josefin), sans-serif",
                  fontSize: "0.95rem",
                  color: "var(--muted)",
                  lineHeight: 1.95,
                  fontWeight: 300,
                  maxWidth: "520px",
                  marginBottom: "2rem",
                }}
              >
                {course.description}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-josefin), sans-serif",
                  fontSize: "0.7rem",
                  letterSpacing: "0.15em",
                  fontStyle: "italic",
                  color: "var(--muted)",
                  opacity: 0.7,
                }}
              >
                {course.note}
              </p>
            </div>

            {/* Food photograph */}
            <div
              className="course-image"
              style={{
                flexShrink: 0,
                width: "clamp(220px, 28vw, 360px)",
                aspectRatio: "3/4",
                position: "relative",
                overflow: "hidden",
                border: "1px solid var(--border)",
              }}
            >
              <Image
                src={course.image}
                alt={course.imageAlt}
                fill
                sizes="(max-width: 768px) 0px, 360px"
                style={{ objectFit: "cover", objectPosition: "center" }}
              />
              {/* Subtle colour overlay to pull image into the palette */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to bottom, rgba(13,24,16,0.08) 0%, rgba(13,24,16,0.35) 100%)",
                  mixBlendMode: "multiply",
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Booking nudge at end of menu */}
      <div
        style={{
          backgroundColor: "var(--bg)",
          padding: "5rem clamp(1.5rem, 5vw, 4rem)",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-cinzel), serif",
            fontSize: "clamp(1.2rem, 2.5vw, 1.8rem)",
            fontWeight: 400,
            color: "var(--text)",
            letterSpacing: "0.05em",
            marginBottom: "2rem",
          }}
        >
          Sittings at 6:30 pm and 9:00 pm
        </p>
        <a
          href="#booking"
          style={{
            fontFamily: "var(--font-josefin), sans-serif",
            fontSize: "0.75rem",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "var(--bg)",
            backgroundColor: "var(--accent)",
            padding: "1rem 2.5rem",
            textDecoration: "none",
            display: "inline-block",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--accent-light)")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--accent)")}
        >
          Reserve Your Seat
        </a>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .course-image {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
