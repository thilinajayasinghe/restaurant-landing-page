"use client";

import { useState } from "react";

const timeSlots = ["18:30", "19:00", "19:30", "21:00", "21:30", "22:00"];

type FormState = {
  date: string;
  time: string;
  guests: number;
  name: string;
  phone: string;
};

type SubmitState = "idle" | "loading" | "success" | "error";

export default function Booking() {
  const [form, setForm] = useState<FormState>({
    date: "",
    time: "",
    guests: 2,
    name: "",
    phone: "",
  });
  const [submitState, setSubmitState] = useState<SubmitState>("idle");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function adjustGuests(delta: number) {
    setForm((prev) => ({
      ...prev,
      guests: Math.max(1, Math.min(10, prev.guests + delta)),
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.date || !form.time || !form.name || !form.phone) return;
    setSubmitState("loading");
    setTimeout(() => {
      setSubmitState("success");
    }, 1400);
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "transparent",
    border: "none",
    borderBottom: "1px solid var(--border-accent)",
    padding: "0.75rem 0",
    fontFamily: "var(--font-josefin), sans-serif",
    fontSize: "0.9rem",
    fontWeight: 300,
    color: "var(--text)",
    outline: "none",
    letterSpacing: "0.05em",
    transition: "border-color 0.3s ease",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "var(--font-josefin), sans-serif",
    fontSize: "0.6rem",
    letterSpacing: "0.3em",
    textTransform: "uppercase",
    color: "var(--muted)",
    marginBottom: "0.5rem",
  };

  return (
    <section
      id="booking"
      style={{
        backgroundColor: "var(--surface)",
        padding: "clamp(5rem, 10vh, 8rem) clamp(1.5rem, 5vw, 4rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-10%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "700px",
          height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(212,160,58,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
          animation: "glowPulse 6s ease-in-out infinite",
        }}
      />

      <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative" }}>
        {/* Section header */}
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
          Reservations
        </p>
        <h2
          style={{
            fontFamily: "var(--font-cinzel), serif",
            fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
            fontWeight: 400,
            color: "var(--text)",
            letterSpacing: "0.05em",
            marginBottom: "0.75rem",
          }}
        >
          Reserve Your Table
        </h2>
        <p
          style={{
            fontFamily: "var(--font-josefin), sans-serif",
            fontSize: "0.9rem",
            color: "var(--muted)",
            fontWeight: 300,
            lineHeight: 1.7,
            maxWidth: "480px",
            marginBottom: "3.5rem",
          }}
        >
          We seat a maximum of twenty guests per sitting. Reservations are confirmed by phone within 24 hours.
        </p>

        {submitState === "success" ? (
          <div
            style={{
              border: "1px solid var(--border-accent)",
              padding: "3rem",
              textAlign: "center",
              animation: "fadeIn 0.6s ease forwards",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-cinzel), serif",
                fontSize: "1.4rem",
                color: "var(--accent)",
                letterSpacing: "0.1em",
                marginBottom: "1rem",
              }}
            >
              Request Received
            </p>
            <p
              style={{
                fontFamily: "var(--font-josefin), sans-serif",
                fontSize: "0.9rem",
                color: "var(--muted)",
                fontWeight: 300,
                lineHeight: 1.8,
              }}
            >
              Thank you, {form.name.split(" ")[0]}. We will call you within 24 hours to confirm your table for{" "}
              {form.guests} {form.guests === 1 ? "guest" : "guests"} on{" "}
              {new Date(form.date + "T12:00:00").toLocaleDateString("en-GB", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}{" "}
              at {form.time}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "2rem 3rem",
              }}
              className="booking-grid"
            >
              {/* Date */}
              <div>
                <label htmlFor="date" style={labelStyle}>
                  Date
                </label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  required
                  value={form.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  style={{
                    ...inputStyle,
                    colorScheme: "dark",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderBottomColor = "var(--accent)")}
                  onBlur={(e) => (e.currentTarget.style.borderBottomColor = "var(--border-accent)")}
                />
              </div>

              {/* Party size */}
              <div>
                <label style={labelStyle}>Guests</label>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1.25rem",
                    borderBottom: "1px solid var(--border-accent)",
                    padding: "0.75rem 0",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => adjustGuests(-1)}
                    aria-label="Decrease guests"
                    style={{
                      width: "28px",
                      height: "28px",
                      border: "1px solid var(--border-accent)",
                      background: "none",
                      color: "var(--accent)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-josefin), sans-serif",
                      fontSize: "1.1rem",
                      transition: "border-color 0.2s ease",
                      flexShrink: 0,
                    }}
                  >
                    −
                  </button>
                  <span
                    style={{
                      fontFamily: "var(--font-cinzel), serif",
                      fontSize: "1.1rem",
                      color: "var(--text)",
                      minWidth: "2rem",
                      textAlign: "center",
                    }}
                  >
                    {form.guests}
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustGuests(1)}
                    aria-label="Increase guests"
                    style={{
                      width: "28px",
                      height: "28px",
                      border: "1px solid var(--border-accent)",
                      background: "none",
                      color: "var(--accent)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-josefin), sans-serif",
                      fontSize: "1.1rem",
                      transition: "border-color 0.2s ease",
                      flexShrink: 0,
                    }}
                  >
                    +
                  </button>
                  <span
                    style={{
                      fontFamily: "var(--font-josefin), sans-serif",
                      fontSize: "0.75rem",
                      color: "var(--muted)",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {form.guests === 1 ? "guest" : "guests"}
                  </span>
                </div>
              </div>

              {/* Time slots — full width */}
              <div style={{ gridColumn: "1 / -1" }}>
                <label style={labelStyle}>Preferred Time</label>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.75rem",
                    marginTop: "0.75rem",
                  }}
                >
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, time: slot }))}
                      style={{
                        padding: "0.6rem 1.25rem",
                        border: `1px solid ${form.time === slot ? "var(--accent)" : "var(--border)"}`,
                        background:
                          form.time === slot ? "var(--accent)" : "transparent",
                        color:
                          form.time === slot ? "var(--bg)" : "var(--muted)",
                        fontFamily: "var(--font-josefin), sans-serif",
                        fontSize: "0.75rem",
                        letterSpacing: "0.15em",
                        cursor: "pointer",
                        transition: "all 0.25s ease",
                      }}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name */}
              <div>
                <label htmlFor="name" style={labelStyle}>
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  style={{
                    ...inputStyle,
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderBottomColor = "var(--accent)")}
                  onBlur={(e) => (e.currentTarget.style.borderBottomColor = "var(--border-accent)")}
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" style={labelStyle}>
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="+44 7700 000000"
                  value={form.phone}
                  onChange={handleChange}
                  style={inputStyle}
                  onFocus={(e) => (e.currentTarget.style.borderBottomColor = "var(--accent)")}
                  onBlur={(e) => (e.currentTarget.style.borderBottomColor = "var(--border-accent)")}
                />
              </div>
            </div>

            {/* Submit */}
            <div style={{ marginTop: "3rem" }}>
              <button
                type="submit"
                disabled={submitState === "loading"}
                style={{
                  width: "100%",
                  padding: "1.1rem",
                  background: "var(--accent)",
                  border: "none",
                  color: "var(--bg)",
                  fontFamily: "var(--font-josefin), sans-serif",
                  fontSize: "0.75rem",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  fontWeight: 400,
                  cursor: submitState === "loading" ? "wait" : "pointer",
                  transition: "background-color 0.3s ease",
                  opacity: submitState === "loading" ? 0.7 : 1,
                }}
                onMouseEnter={(e) => {
                  if (submitState !== "loading")
                    e.currentTarget.style.backgroundColor = "var(--accent-light)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--accent)";
                }}
              >
                {submitState === "loading" ? "Sending Request…" : "Send Reservation Request"}
              </button>
              <p
                style={{
                  marginTop: "1rem",
                  fontFamily: "var(--font-josefin), sans-serif",
                  fontSize: "0.7rem",
                  color: "var(--muted)",
                  textAlign: "center",
                  letterSpacing: "0.05em",
                }}
              >
                We will call you to confirm within 24 hours. No card details required at this stage.
              </p>
            </div>
          </form>
        )}
      </div>

      <style>{`
        @media (max-width: 600px) {
          .booking-grid {
            grid-template-columns: 1fr !important;
          }
        }
        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(0.5) sepia(1) saturate(2) hue-rotate(5deg);
          opacity: 0.6;
          cursor: pointer;
        }
        input::placeholder {
          color: var(--muted);
          opacity: 0.5;
        }
      `}</style>
    </section>
  );
}
