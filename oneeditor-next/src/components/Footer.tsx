"use client";

import Link from "next/link";

const services = ["Video Editing", "SEO", "Website Creation", "Social Media"];
const companyLinks = [
  ["About", "/about"],
  ["Pricing", "/pricing"],
  ["Blog", "/blog"],
  ["Contact", "/#contact"],
];

export default function Footer() {
  return (
    <footer>
      <div className="container" style={{ paddingTop: 56, paddingBottom: 32 }}>
        <div className="footer-grid">
          <div className="footer-brand">
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                fontFamily: "var(--font-display)",
                fontSize: "1.9rem",
                letterSpacing: "0.06em",
              }}
            >
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, var(--gold-light), var(--rose))",
                }}
              />
              One<span className="gold">Editor</span>
            </div>
            <p>
              Motion-led brand experiences for ambitious businesses that want to
              look sharper, feel more premium, and convert with more clarity.
            </p>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {services.map((item) => (
                <li key={item}>
                  <Link href="/services">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              {companyLinks.map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Copyright 2026 OneEditor. All rights reserved.</span>
          <span>Bengaluru, India</span>
        </div>
      </div>
    </footer>
  );
}
