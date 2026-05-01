"use client";
import Image from "next/image";
import { useReveal } from "../../components/useAnimations";

const team = [
  {
    name: "A H Bhushieth", role: "Founder & Video Strategist", initial: "B",
    bio: "3+ years in video editing with 5M+ views generated for brands. Beyond OneEditor, Bhushieth is the founder of BizLens — his personally built product designed to help business entrepreneurs with deep analysis, growth strategy, and market positioning.",
    stats: [{ num: "3+", label: "Years Experience" }, { num: "5M+", label: "Views Generated" }],
    badge: "🔭 Also Founder of BizLens",
  },
  {
    name: "Srinivas", role: "Senior Web Developer", initial: "S",
    bio: "4+ years experience specialized in business and service websites. Builds fast, conversion-optimized, mobile-first websites that look premium and perform even better. Every OneEditor website is hand-coded for quality.",
    stats: [{ num: "4+", label: "Years Experience" }, { num: "100%", label: "Custom Code" }],
    badge: null,
  },
];

const clients = [
  { name: "Adani", path: "Adani.jpeg" },
  { name: "Colavita", path: "Colavita.png" },
  { name: "Iruve", path: "iruve.png" },
  { name: "M&S", path: "M&s.png" },
  { name: "Ospreay", path: "Ospreay.jpeg" },
  { name: "Radio Michi", path: "radio_michi.jpeg" },
  { name: "Space Time", path: "Space_time.png" },
  { name: "Zydus", path: "zydus.png" },
  { name: "Kama Ayvur Veda", path: "kama_ayvur_veda.jpg" },
];

const igPages = [
  { name: "Business Madona", followers: "50K+", niche: "Business insights", accent: "Editorial growth" },
  { name: "Aerialkannadiga", followers: "200K+", niche: "Travel creator", accent: "Visual storytelling" },
  { name: "Vision Express", followers: "250K+", niche: "Retail brand", accent: "Campaign content" },
  { name: "Kannadafoodie", followers: "90K+", niche: "Food community", accent: "Local reach" },
];

export default function AboutPage() {
  useReveal();

  return (
    <>
      <section style={{ padding: "160px 0 80px", borderBottom: "1px solid var(--border)", position: "relative", overflow: "hidden" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="section-label reveal">Who We Are</div>
          <h1 className="reveal" style={{ animation: "fadeInUp 0.8s ease-out 0.2s backwards" }}>The Team Behind Your Growth</h1>
          <p className="reveal" style={{ color: "var(--muted)", fontSize: "1.1rem", maxWidth: 520, marginTop: 16, animation: "fadeInUp 0.8s ease-out 0.4s backwards" }}>Small team. Big results. Every project we take on gets our full strategic attention.</p>
        </div>
      </section>

      {/* Team */}
      <section style={{ position: "relative", overflow: "hidden" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="section-label reveal">The Team</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30 }} data-stagger>
            {team.map((member, i) => (
              <div key={i} data-stagger-item className={`reveal reveal-delay-${i} scroll-scale`}
                style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", overflow: "hidden", transition: "all var(--transition)", animation: `fadeInUp 0.8s ease-out ${0.2 + i * 0.15}s backwards` }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-10px)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(240,165,0,0.4)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 20px 60px rgba(240,165,0,0.1)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.boxShadow = ""; }}>
                <div style={{ height: 300, background: "linear-gradient(135deg,#1a1500,#0f0f0f)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: "8rem", color: "rgba(240,165,0,0.15)", animation: "scaleIn 0.8s ease-out" }}>{member.initial}</span>
                </div>
                <div style={{ padding: 36 }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "2rem", marginBottom: 4 }}>{member.name}</div>
                  <div style={{ color: "var(--gold)", fontFamily: "var(--font-mono)", fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 20 }}>{member.role}</div>
                  {member.badge && (
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(240,165,0,0.08)", border: "1px solid rgba(240,165,0,0.25)", color: "var(--gold)", padding: "8px 16px", borderRadius: 6, fontSize: "0.8rem", fontFamily: "var(--font-mono)", marginBottom: 20, animation: "slideInLeft 0.8s ease-out" }}>{member.badge}</div>
                  )}
                  <p style={{ color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.8, marginBottom: 24 }}>{member.bio}</p>
                  <div style={{ display: "flex", gap: 30, paddingTop: 20, borderTop: "1px solid var(--border)" }}>
                    {member.stats.map((s, j) => (
                      <div key={j} style={{ animation: `fadeInUp 0.8s ease-out ${0.3 + i * 0.15 + j * 0.1}s backwards` }}>
                        <div style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", color: "var(--gold)" }}>{s.num}</div>
                        <div style={{ fontSize: "0.75rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section style={{ background: "var(--dark)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", position: "relative", overflow: "hidden", padding: "80px 0" }}>
        <div style={{ position: "relative", zIndex: 1 }}>
          <div className="container" style={{ marginBottom: 50 }}>
            <div className="section-label reveal">Our Clients</div>
            <h2 className="reveal">Brands We've Worked With</h2>
          </div>

          {/* Marquee Container */}
          <div style={{ position: "relative", overflow: "hidden" }}>
            <div
              style={{
                display: "flex",
                gap: 32,
                animation: "marquee 80s linear infinite",
                width: "max-content",
              }}
            >
              {/* First set of logos */}
              {clients.map((brand, i) => (
                <div
                  key={`first-${i}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "20px",
                    minWidth: "160px",
                    minHeight: "140px",
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius)",
                    transition: "all 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(240,165,0,0.4)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 24px 80px rgba(0, 0, 0, 0.45)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                    (e.currentTarget as HTMLElement).style.transform = "";
                    (e.currentTarget as HTMLElement).style.boxShadow = "";
                  }}
                >
                  <Image
                    src={`/brand_logos/${brand.path}`}
                    alt={brand.name}
                    width={140}
                    height={100}
                    style={{
                      maxWidth: "100%",
                      height: "auto",
                      maxHeight: "100px",
                      objectFit: "contain",
                      transition: "filter 0.35s ease",
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLImageElement).style.filter = "brightness(1.15)";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLImageElement).style.filter = "brightness(1)";
                    }}
                  />
                </div>
              ))}

              {/* Duplicate set for seamless loop */}
              {clients.map((brand, i) => (
                <div
                  key={`second-${i}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "20px",
                    minWidth: "160px",
                    minHeight: "140px",
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius)",
                    transition: "all 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(240,165,0,0.4)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 24px 80px rgba(0, 0, 0, 0.45)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                    (e.currentTarget as HTMLElement).style.transform = "";
                    (e.currentTarget as HTMLElement).style.boxShadow = "";
                  }}
                >
                  <Image
                    src={`/brand_logos/${brand.path}`}
                    alt={brand.name}
                    width={140}
                    height={100}
                    style={{
                      maxWidth: "100%",
                      height: "auto",
                      maxHeight: "100px",
                      objectFit: "contain",
                      transition: "filter 0.35s ease",
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLImageElement).style.filter = "brightness(1.15)";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLImageElement).style.filter = "brightness(1)";
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* IG Pages */}
      <section style={{ position: "relative", overflow: "hidden" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="section-label reveal">Featured Accounts</div>
          <h2 className="reveal">Instagram Pages We Manage</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 24, marginTop: 60 }} data-stagger>
            {igPages.map((page, i) => (
              <div
                key={i}
                data-stagger-item
                className={`reveal reveal-delay-${i % 2} scroll-scale`}
                style={{
                  animation: `fadeInUp 0.8s ease-out ${0.2 + (i % 2) * 0.15}s backwards`,
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: 26,
                  padding: 28,
                  border: "1px solid rgba(255,255,255,0.09)",
                  background:
                    "radial-gradient(circle at top right, rgba(255, 138, 91, 0.18), transparent 28%), radial-gradient(circle at bottom left, rgba(144, 246, 255, 0.12), transparent 30%), linear-gradient(180deg, rgba(255,255,255,0.06), rgba(19,21,33,0.96))",
                  boxShadow: "0 18px 44px rgba(0,0,0,0.22)",
                }}
              >
                <div style={{ position: "absolute", top: -30, right: -10, width: 120, height: 120, borderRadius: "50%", background: "radial-gradient(circle, rgba(255, 209, 102, 0.16), transparent 70%)", filter: "blur(8px)" }} />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 18, position: "relative", zIndex: 1 }}>
                  <div>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                      <div style={{ width: 50, height: 50, borderRadius: 16, background: "linear-gradient(135deg, #ffd166, #ff8a5b 45%, #90f6ff)", display: "flex", alignItems: "center", justifyContent: "center", color: "#111", fontWeight: 700, boxShadow: "0 10px 30px rgba(255,138,91,0.2)" }}>
                        IG
                      </div>
                      <div>
                        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--gold-light)" }}>
                          {page.accent}
                        </div>
                        <p style={{ color: "var(--muted)", marginTop: 4 }}>{page.niche}</p>
                      </div>
                    </div>
                    <h3 style={{ marginBottom: 6 }}>{page.name}</h3>
                    <p style={{ color: "var(--muted)" }}>Managed Instagram account with motion-led content and audience growth.</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "2.6rem", color: "var(--gold-light)", lineHeight: 0.95 }}>{page.followers}</div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", marginTop: 8 }}>
                      followers
                    </div>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginTop: 24, position: "relative", zIndex: 1 }}>
                  {["Reels", "Stories", "Brand voice"].map((tag) => (
                    <div key={tag} style={{ padding: "10px 12px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.04)", textAlign: "center", fontSize: "0.78rem", color: "var(--white)" }}>
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
