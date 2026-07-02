"use client";

export default function Footer() {
  const colLabel: React.CSSProperties = {
    fontFamily: "var(--font-josefin), sans-serif",
    fontSize: "0.6rem",
    letterSpacing: "0.35em",
    textTransform: "uppercase",
    color: "var(--accent)",
    marginBottom: "1.25rem",
  };

  const colText: React.CSSProperties = {
    fontFamily: "var(--font-josefin), sans-serif",
    fontSize: "0.85rem",
    color: "var(--muted)",
    fontWeight: 300,
    lineHeight: 2,
  };

  const linkStyle: React.CSSProperties = {
    color: "var(--muted)",
    textDecoration: "none",
    transition: "color 0.25s ease",
    fontFamily: "var(--font-josefin), sans-serif",
    fontSize: "0.85rem",
    fontWeight: 300,
  };

  return (
    <footer
      style={{
        backgroundColor: "var(--bg)",
        borderTop: "1px solid var(--border)",
        padding: "clamp(3.5rem, 7vh, 5rem) clamp(1.5rem, 5vw, 4rem) 2rem",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Logo row */}
        <div
          style={{
            marginBottom: "3.5rem",
            display: "flex",
            alignItems: "center",
            gap: "1.5rem",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-cinzel), serif",
              fontSize: "1.5rem",
              fontWeight: 600,
              letterSpacing: "0.3em",
              color: "var(--text)",
            }}
          >
            EMBER
          </span>
          <div
            style={{
              height: "1px",
              flex: 1,
              background: "linear-gradient(to right, var(--border-accent), transparent)",
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-josefin), sans-serif",
              fontSize: "0.65rem",
              letterSpacing: "0.2em",
              color: "var(--muted)",
              textTransform: "uppercase",
            }}
          >
            ★★ Michelin
          </span>
        </div>

        {/* Columns */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "3rem",
          }}
          className="footer-grid"
        >
          {/* Hours */}
          <div>
            <p style={colLabel}>Opening Hours</p>
            <div style={colText}>
              <p>Wednesday – Thursday</p>
              <p style={{ color: "var(--text)", marginBottom: "0.5rem" }}>18:30 – 23:00</p>
              <p>Friday – Saturday</p>
              <p style={{ color: "var(--text)", marginBottom: "0.5rem" }}>18:30 – 23:30</p>
              <p>Sunday</p>
              <p style={{ color: "var(--text)" }}>12:00 – 17:00</p>
            </div>
            <p style={{ ...colText, marginTop: "1rem", fontSize: "0.75rem", opacity: 0.6, fontStyle: "italic" }}>
              Closed Monday & Tuesday
            </p>
          </div>

          {/* Address */}
          <div>
            <p style={colLabel}>Find Us</p>
            <address style={{ ...colText, fontStyle: "normal" }}>
              <p>14 Ironworks Lane</p>
              <p>Bethnal Green</p>
              <p>London E2 7PT</p>
            </address>
            <a
              href="https://maps.google.com/?q=Bethnal+Green+London"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                ...linkStyle,
                display: "inline-block",
                marginTop: "1rem",
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--accent)",
                borderBottom: "1px solid var(--border-accent)",
                paddingBottom: "2px",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-light)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--accent)")}
            >
              View on Map →
            </a>
          </div>

          {/* Contact */}
          <div>
            <p style={colLabel}>Contact</p>
            <div style={colText}>
              <p>Reservations</p>
              <a
                href="tel:+442071234567"
                style={{ ...linkStyle, color: "var(--text)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text)")}
              >
                +44 20 7123 4567
              </a>
              <p style={{ marginTop: "0.75rem" }}>Enquiries</p>
              <a
                href="mailto:hello@emberrestaurant.com"
                style={{ ...linkStyle, color: "var(--text)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text)")}
              >
                hello@emberrestaurant.com
              </a>
            </div>
          </div>

          {/* Social */}
          <div>
            <p style={colLabel}>Follow</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {[
                { label: "Instagram", href: "#" },
                { label: "Facebook", href: "#" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  style={{
                    ...linkStyle,
                    fontSize: "0.85rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
                >
                  <span
                    style={{
                      width: "20px",
                      height: "1px",
                      backgroundColor: "var(--border-accent)",
                      display: "inline-block",
                    }}
                  />
                  {s.label}
                </a>
              ))}
            </div>

            <div style={{ marginTop: "2rem" }}>
              <a
                href="#booking"
                style={{
                  display: "inline-block",
                  padding: "0.75rem 1.5rem",
                  border: "1px solid var(--accent)",
                  color: "var(--accent)",
                  fontFamily: "var(--font-josefin), sans-serif",
                  fontSize: "0.65rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--accent)";
                  e.currentTarget.style.color = "var(--bg)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "var(--accent)";
                }}
              >
                Reserve
              </a>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div
          style={{
            marginTop: "4rem",
            paddingTop: "1.5rem",
            borderTop: "1px solid var(--border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-josefin), sans-serif",
              fontSize: "0.65rem",
              color: "var(--muted)",
              letterSpacing: "0.1em",
              opacity: 0.5,
            }}
          >
            © {new Date().getFullYear()} Ember Restaurant Ltd. All rights reserved.
          </p>
          <p
            style={{
              fontFamily: "var(--font-josefin), sans-serif",
              fontSize: "0.65rem",
              color: "var(--muted)",
              letterSpacing: "0.1em",
              opacity: 0.5,
            }}
          >
            Privacy · Allergen information available on request
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 500px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
