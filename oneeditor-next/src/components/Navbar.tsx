"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Portfolio", "/portfolio"],
  ["Blog", "/blog"],
  ["About", "/about"],
  ["Pricing", "/pricing"],
] as const;

const mobileLinks = [...links, ["Contact", "/#contact"]] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 18,
          left: "50%",
          transform: "translateX(-50%)",
          width: "min(1180px, calc(100% - 28px))",
          zIndex: 1100,
          padding: scrolled ? "10px 16px" : "12px 18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderRadius: 999,
          border: scrolled ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(255,255,255,0.04)",
          background: scrolled ? "rgba(10, 11, 18, 0.32)" : "rgba(10, 11, 18, 0.08)",
          backdropFilter: "blur(10px)",
          boxShadow: scrolled ? "0 10px 30px rgba(0,0,0,0.14)" : "none",
          transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
          animation: "fadeInDown 0.8s ease-out",
        }}
      >
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            fontFamily: "var(--font-display)",
            fontSize: "1.65rem",
            letterSpacing: "0.06em",
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "linear-gradient(135deg, var(--gold-light), var(--rose))",
              boxShadow: "0 0 14px rgba(255, 209, 102, 0.42)",
            }}
          />
          One<span style={{ color: "var(--gold-light)" }}>Editor</span>
        </Link>

        <ul
          className="nav-links-desktop"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          {links.map(([label, href]) => {
            const active = isActive(href);

            return (
              <li key={href}>
                <Link
                  href={href}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    minHeight: 40,
                    padding: "0 16px",
                    borderRadius: 999,
                    color: active ? "var(--white)" : "var(--muted)",
                    fontSize: "0.8rem",
                    fontWeight: 500,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    background: active ? "rgba(255,255,255,0.08)" : "transparent",
                    boxShadow: active ? "inset 0 0 0 1px rgba(255,255,255,0.08), 0 0 22px rgba(255, 209, 102, 0.12)" : "none",
                    textShadow: active ? "0 0 14px rgba(255,255,255,0.22)" : "none",
                  }}
                >
                  {label}
                </Link>
              </li>
            );
          })}
          <li>
            <Link href="/#contact" className="btn btn-primary" style={{ minHeight: 42, padding: "10px 18px" }}>
              Get audit
            </Link>
          </li>
        </ul>

        <button
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
          className="hamburger-btn"
          style={{
            display: "none",
            width: 46,
            height: 46,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,255,255,0.03)",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <span style={{ display: "grid", gap: 5 }}>
            {[0, 1, 2].map((index) => (
              <span
                key={index}
                style={{
                  width: 18,
                  height: 2,
                  background: "var(--white)",
                  borderRadius: 999,
                  transition: "transform 0.25s ease, opacity 0.25s ease",
                  transform:
                    menuOpen && index === 0
                      ? "translateY(7px) rotate(45deg)"
                      : menuOpen && index === 2
                        ? "translateY(-7px) rotate(-45deg)"
                        : "none",
                  opacity: menuOpen && index === 1 ? 0 : 1,
                }}
              />
            ))}
          </span>
        </button>
      </nav>

      {menuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1090,
            background:
              "radial-gradient(circle at top left, rgba(255, 138, 91, 0.12), transparent 24%), linear-gradient(180deg, rgba(9,9,13,0.9), rgba(8,8,12,0.96))",
            backdropFilter: "blur(18px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            animation: "fadeIn 0.28s ease-out",
          }}
        >
          {mobileLinks.map(([label, href], index) => (
            <Link
              key={`${label}-${href}`}
              href={href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.4rem, 9vw, 4.6rem)",
                letterSpacing: "0.08em",
                color: isActive(href) ? "var(--gold-light)" : "var(--white)",
                textShadow: isActive(href) ? "0 0 24px rgba(255, 209, 102, 0.18)" : "none",
                animation: `fadeInUp 0.5s ease-out ${index * 0.08}s backwards`,
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        .nav-links-desktop a:hover {
          color: var(--white);
        }

        @media (max-width: 900px) {
          .nav-links-desktop {
            display: none !important;
          }

          .hamburger-btn {
            display: inline-flex !important;
          }
        }
      `}</style>
    </>
  );
}
