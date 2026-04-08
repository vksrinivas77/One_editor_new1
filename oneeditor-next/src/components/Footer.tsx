"use client";
import Link from "next/link";
import { useEffect } from "react";

export default function Footer() {
  useEffect(() => {
    const footerItems = document.querySelectorAll(".footer-col");
    footerItems.forEach((item, i) => {
      (item as HTMLElement).style.animation = `slideInUp 0.8s ease-out ${0.2 + i * 0.15}s backwards`;
    });
  }, []);

  return (
    <footer style={{ animation: "fadeIn 0.8s ease-out" }}>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand" style={{ animation: "slideInLeft 0.8s ease-out 0.2s backwards" }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", letterSpacing: "0.05em" }}>
              One<span className="gold">Editor</span>
            </div>
            <p>We don't just make content. We grow businesses. Growth-focused agency based in Bengaluru.</p>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {["Video Editing", "SEO", "Website Creation", "Social Media"].map((s, i) => (
                <li key={s} style={{ animation: `fadeInUp 0.6s ease-out ${0.35 + i * 0.08}s backwards` }}>
                  <Link href="/services" style={{ position: "relative", display: "inline-block" }}
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.color = "var(--white)";
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.color = "var(--muted)";
                    }}>
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              {[["About Us", "/about"], ["Pricing", "/pricing"], ["Contact", "/#contact"]].map(([label, url], i) => (
                <li key={url} style={{ animation: `fadeInUp 0.6s ease-out ${0.35 + i * 0.08}s backwards` }}>
                  <Link href={url} style={{ position: "relative", display: "inline-block" }}
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.color = "var(--white)";
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.color = "var(--muted)";
                    }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span style={{ animation: "fadeIn 0.8s ease-out 0.6s backwards" }}>© 2025 OneEditor. All rights reserved.</span>
          <span style={{ animation: "fadeIn 0.8s ease-out 0.7s backwards" }}>Bengaluru, India</span>
        </div>
      </div>
    </footer>
  );
}
