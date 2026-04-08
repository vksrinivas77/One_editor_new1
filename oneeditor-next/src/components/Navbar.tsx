"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          padding: scrolled ? "18px 40px" : "28px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: scrolled ? "rgba(8,8,8,0.94)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid #242424" : "none",
          transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
          animation: "fadeInDown 0.8s ease-out",
        }}
      >
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.8rem",
            letterSpacing: "0.05em",
            animation: "slideInLeft 0.6s ease-out",
            display: "inline-block",
          }}
        >
          One<span style={{ color: "var(--gold)" }}>Editor</span>
        </Link>

        {/* Desktop links */}
        <ul
          style={{ display: "flex", gap: 40, alignItems: "center", listStyle: "none" }}
          className="nav-links-desktop"
        >
          {[
            ["Home", "/"],
            ["Services", "/services"],
            ["About", "/about"],
            ["Pricing", "/pricing"],
          ].map(([label, href], i) => (
            <li
              key={href}
              style={{
                animation: `slideInDown 0.6s ease-out ${0.1 + i * 0.08}s backwards`,
              }}
            >
              <Link
                href={href}
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 500,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--muted)",
                  transition: "all 0.3s",
                  position: "relative",
                  display: "inline-block",
                  paddingBottom: 6,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--gold)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--muted)";
                }}
              >
                {label}
              </Link>
            </li>
          ))}
          <li
            style={{
              animation: "slideInDown 0.6s ease-out 0.42s backwards",
            }}
          >
            <Link
              href="/#contact"
              style={{
                background: "var(--gold)",
                color: "var(--black)",
                padding: "10px 24px",
                borderRadius: 4,
                fontSize: "0.8rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                transition: "all 0.3s",
                cursor: "pointer",
                display: "inline-block",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform =
                  "translateY(-2px)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 10px 30px rgba(240,165,0,0.3)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "";
                (e.currentTarget as HTMLElement).style.boxShadow = "";
              }}
            >
              Get Audit →
            </Link>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: "none",
            flexDirection: "column",
            gap: 6,
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 4,
          }}
          className="hamburger-btn"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                width: 26,
                height: 2,
                background: "var(--white)",
                display: "block",
                transition: "all 0.35s",
                transform: menuOpen
                  ? i === 0
                    ? "translateY(8px) rotate(45deg)"
                    : i === 2
                      ? "translateY(-8px) rotate(-45deg)"
                      : "none"
                  : "none",
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "var(--black)",
            zIndex: 999,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 40,
            animation: "fadeIn 0.3s ease-out",
          }}
        >
          {[
            ["Home", "/"],
            ["Services", "/services"],
            ["About", "/about"],
            ["Pricing", "/pricing"],
            ["Get Audit", "/#contact"],
          ].map(([label, href], i) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "3rem",
                color: "var(--muted)",
                transition: "all 0.3s",
                animation: `fadeInUp 0.6s ease-out ${0.1 + i * 0.1}s backwards`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = "var(--gold)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = "var(--muted)";
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-links-desktop { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
