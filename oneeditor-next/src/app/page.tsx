"use client";
import { useReveal, useCounter, useMarquee, usePageProgress, useHeroAnimation, useScrollScale, useStaggerAnimation } from "../components/useAnimations";

const stats = [
  { count: 5, suffix: "M+", label: "Views Generated" },
  { count: 13, suffix: "K", label: "Followers Grown (Single Client)" },
  { count: 3, suffix: "x", label: "Avg. Enquiry Increase" },
  { count: 590, suffix: "K+", label: "Instagram Followers Managed" },
];

const testimonials = [
  { text: "Our Instagram went from 900 followers to 13,000 in five months. Weekend bookings are sold out every week now.", name: "Ramesh N.", role: "The Masala Table", initial: "R" },
  { text: "My property enquiries tripled in 90 days. My listings actually rank on Google now. Best investment I made.", name: "Priya R.", role: "Real Estate Agent", initial: "P" },
];

const tickerItems = ["Video Editing", "SEO Optimization", "Website Creation", "Social Media Management", "Google Business Profile", "Content Strategy", "Reels & Shorts", "Brand Growth"];

export default function Home() {
  useReveal();
  useCounter();
  useMarquee();
  usePageProgress();
  useHeroAnimation();
  useScrollScale();
  useStaggerAnimation();

  return (
    <>
      <div className="page-progress" />

      {/* Hero */}
      <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", paddingTop: 100 }}>
        {/* 4K HD Background Image */}
        <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <img 
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&h=1080&fit=crop" 
            alt="hero background"
            style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.2 }}
          />
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 60% 40%, rgba(240,165,0,0.08) 0%, rgba(8,8,8,0.95) 100%)" }} />
        </div>

        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: 900 }}>
            <div className="hero-animate" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(240,165,0,0.1)", border: "1px solid rgba(240,165,0,0.3)", color: "var(--gold)", padding: "8px 18px", borderRadius: 100, fontSize: "0.75rem", fontFamily: "var(--font-mono)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 32 }}>
              <span style={{ fontSize: "0.5rem" }}>●</span>
              Growth-Focused Content Agency · Bengaluru
            </div>

            <h1 className="hero-animate" style={{ marginBottom: 28 }}>
              Your Business Deserves To Be <span style={{ color: "var(--gold)" }}>Found. Followed. Chosen.</span>
            </h1>

            <p className="hero-animate" style={{ fontSize: "1.1rem", color: "var(--muted)", maxWidth: 540, marginBottom: 48, lineHeight: 1.8 }}>
              You've built something worth showing the world. OneEditor helps businesses, YouTubers, real estate professionals, hotels, and restaurants stop being invisible online.
            </p>

            <div className="hero-animate" style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
              <a href="#contact" className="btn btn-primary">Get Your Free Growth Audit →</a>
              <a href="/services" className="btn btn-outline">See Our Work</a>
            </div>

            <div className="hero-animate" style={{ display: "flex", alignItems: "center", gap: 12, color: "var(--muted)", fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "var(--font-mono)", marginTop: 80 }}>
              <span style={{ width: 1, height: 50, background: "linear-gradient(to bottom, transparent, var(--muted))", display: "block" }} />
              Scroll to explore
            </div>
          </div>
        </div>
      </section>

      {/* Ticker */}
      <div style={{ overflow: "hidden", background: "var(--dark)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "18px 0" }}>
        <div className="marquee-track" data-speed="40" style={{ display: "flex", gap: 60, whiteSpace: "nowrap", width: "max-content" }}>
          {tickerItems.map((item, i) => (
            <span key={i} style={{ fontFamily: "var(--font-display)", fontSize: "1rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--muted)", display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ color: "var(--gold)", fontSize: "0.5rem" }}>●</span> {item}
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <section style={{ background: "var(--dark)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: 0 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)" }}>
          {stats.map((s, i) => (
            <div key={i} className={`reveal reveal-delay-${i} scroll-scale`} style={{ padding: "60px 40px", borderRight: i < 3 ? "1px solid var(--border)" : "none", textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem,5vw,4.5rem)", color: "var(--gold)", lineHeight: 1 }} data-count={s.count} data-suffix={s.suffix}>0</div>
              <div style={{ fontSize: "0.8rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", marginTop: 6 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ background: "var(--dark)", borderTop: "1px solid var(--border)", position: "relative", overflow: "hidden" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="section-label reveal">Client Results</div>
          <h2 className="reveal">Real Businesses. Real Growth.</h2>
          <div data-stagger style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30, marginTop: 60 }}>
            {testimonials.map((t, i) => (
              <div key={i} data-stagger-item className={`card reveal reveal-delay-${i + 1}`} style={{ position: "relative" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "6rem", color: "rgba(240,165,0,0.1)", position: "absolute", top: 10, left: 30, lineHeight: 1 }}>"</div>
                <p style={{ fontSize: "1rem", color: "var(--white)", lineHeight: 1.8, marginBottom: 28, position: "relative", zIndex: 1 }}>{t.text}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg,var(--gold),#c97f00)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontSize: "1.1rem", color: "var(--black)", flexShrink: 0, animation: "scaleIn 0.6s ease-out" }}>{t.initial}</div>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: "0.9rem" }}>{t.name}</div>
                    <div style={{ color: "var(--muted)", fontSize: "0.8rem" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" style={{ position: "relative", overflow: "hidden" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="card reveal scroll-scale" style={{ textAlign: "center", padding: "80px 40px", background: "linear-gradient(135deg,#161616,#1a1500)" }}>
            <h2 style={{ marginBottom: 20 }}>Ready to Stop Being Invisible?</h2>
            <p style={{ color: "var(--muted)", maxWidth: 480, margin: "0 auto 40px", lineHeight: 1.8 }}>Book a free growth audit. No commitment. We'll show you exactly where your business is leaking online visibility.</p>
            <a href="mailto:hello@oneeditor.in" className="btn btn-primary" style={{ margin: "0 auto" }}>Book Your Free Audit →</a>
          </div>
        </div>
      </section>
    </>
  );
}
