"use client";
import { useReveal, useScrollScale, useStaggerAnimation } from "../../components/useAnimations";
import type { Metadata } from "next";

const services = [
  { icon: "🎬", title: "Video Editing", desc: "We've generated over 5 million views for brands through sharp, strategic video editing. Hooks, pacing, captions, and sound design — we know what stops the scroll.", features: ["Reels & YouTube Shorts (up to 60 sec)", "Long-form full edit + SFX", "Colour grading & captions", "Hook-optimised structure", "Sound design & music sync"] },
  { icon: "🔍", title: "SEO", desc: "Local SEO, on-page optimization, and Google Business Profile management built for long-term visibility. Get found when your customers search.", features: ["Local SEO & Google Maps ranking", "On-page optimization", "Google Business Profile management", "Technical SEO audit", "Blog & content strategy"] },
  { icon: "💻", title: "Website Creation", desc: "Fast, mobile-first, conversion-focused websites built from the ground up by our senior developer Srinivas. Websites that work while you sleep.", features: ["Custom 5-page website build", "Mobile-first responsive design", "SEO-ready structure", "Fast loading & optimized", "Contact forms & integrations"] },
  { icon: "📱", title: "Social Media Management", desc: "Consistent, strategic social media content that builds audiences and drives enquiries. We manage Instagram pages with 50K to 250K followers.", features: ["Monthly content calendar", "Post design & copywriting", "Instagram & Facebook management", "Hashtag & growth strategy", "Performance reporting"] },
  { icon: "📊", title: "Content Strategy", desc: "Deep analysis and growth strategy for your brand. We study your market, competitors, and audience to build a plan that compounds over time.", features: ["Competitor analysis", "Content gap identification", "Platform strategy", "Growth roadmap", "Monthly strategy review"] },
  { icon: "⭐", title: "Growth Audit", desc: "A free deep-dive into your online presence. We identify exactly where you're losing visibility, leads, and conversions.", features: ["Website performance check", "SEO gap analysis", "Social media audit", "Competitor benchmarking", "Action plan report"] },
];

const steps = [
  { num: "01", title: "Audit", desc: "We analyse your current online presence, competitors, and growth opportunities." },
  { num: "02", title: "Strategy", desc: "We build a custom growth plan tailored to your business goals and budget." },
  { num: "03", title: "Execute", desc: "Our team delivers consistently — videos, posts, SEO, and web updates on schedule." },
  { num: "04", title: "Grow", desc: "We review results monthly and double down on what's driving your growth." },
];

const cardStyle: React.CSSProperties = {
  background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--radius)",
  padding: "48px 36px", transition: "all var(--transition)", position: "relative", overflow: "hidden",
};

export default function ServicesPage() {
  useReveal();
  useScrollScale();
  useStaggerAnimation();
  
  return (
    <>
      <section style={{ padding: "160px 0 80px", borderBottom: "1px solid var(--border)", position: "relative", overflow: "hidden" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="section-label reveal">What We Do</div>
          <h1 className="reveal" style={{ animation: "fadeInUp 0.8s ease-out 0.2s backwards" }}>Services That Actually Work</h1>
          <p className="reveal" style={{ color: "var(--muted)", fontSize: "1.1rem", maxWidth: 520, marginTop: 16, animation: "fadeInUp 0.8s ease-out 0.4s backwards" }}>Every service we offer is built around one goal — growing your business online, not just making it look good.</p>
        </div>
      </section>

      <section style={{ position: "relative", overflow: "hidden" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }} data-stagger>
            {services.map((s, i) => (
              <div key={i} data-stagger-item className={`reveal reveal-delay-${i % 3} scroll-scale`}
                style={{...cardStyle, animation: `fadeInUp 0.8s ease-out ${0.2 + (i % 3) * 0.15}s backwards`}}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(-12px)"; el.style.borderColor = "rgba(240,165,0,0.4)"; el.style.boxShadow = "0 20px 60px rgba(240,165,0,0.1)"; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = ""; el.style.borderColor = "var(--border)"; el.style.boxShadow = ""; }}>
                <span style={{ fontSize: "2.5rem", marginBottom: 28, display: "block", animation: "scaleIn 0.6s ease-out" }}>{s.icon}</span>
                <h3 style={{ marginBottom: 16 }}>{s.title}</h3>
                <p style={{ color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.8, marginBottom: 28 }}>{s.desc}</p>
                <ul style={{ marginTop: 20 }}>
                  {s.features.map((f, j) => (
                    <li key={j} style={{ color: "var(--muted)", fontSize: "0.85rem", padding: "8px 0", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 10, animation: `slideInLeft 0.6s ease-out ${0.3 + j * 0.08}s backwards` }}>
                      <span style={{ color: "var(--gold)", flexShrink: 0 }}>→</span>{f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--dark)", borderTop: "1px solid var(--border)", position: "relative", overflow: "hidden" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="section-label reveal">How We Work</div>
          <h2 className="reveal">Our Process</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", marginTop: 60 }} data-stagger>
            {steps.map((s, i) => (
              <div key={i} data-stagger-item className={`reveal reveal-delay-${i} scroll-scale`} style={{ padding: "48px 32px", borderRight: i < 3 ? "1px solid var(--border)" : "none", animation: `fadeInUp 0.8s ease-out ${0.2 + i * 0.15}s backwards` }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "4rem", color: "rgba(240,165,0,0.1)", lineHeight: 1, marginBottom: 20 }}>{s.num}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", marginBottom: 12 }}>{s.title}</div>
                <p style={{ color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="card reveal scroll-scale" style={{ textAlign: "center", padding: "80px 40px", animation: "fadeInUp 0.8s ease-out 0.4s backwards" }}>
            <h2 style={{ marginBottom: 20 }}>Ready to <span className="gold">Start Growing?</span></h2>
            <p style={{ color: "var(--muted)", maxWidth: 440, margin: "0 auto 40px" }}>Book a free audit and let's build your growth plan together.</p>
            <a href="/#contact" className="btn btn-primary">Get Free Growth Audit →</a>
          </div>
        </div>
      </section>
    </>
  );
}
