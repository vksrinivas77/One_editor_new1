"use client";
import { useState } from "react";
import { useReveal, useScrollScale, useStaggerAnimation } from "../../components/useAnimations";
import { FlipCard } from "../../components/FlipCard";

const plans = [
  { name: "Starter", price: "7,999", featured: false, features: ["12 Social Media Posts", "2 Video Edits (Reels/Shorts)", "Basic SEO Audit", "Google Business Profile setup", "Monthly performance report"] },
  { name: "Growth", price: "14,999", featured: true, features: ["20 Social Media Posts", "4 Video Edits", "Full On-Page SEO", "Google Business Management", "Competitor tracking", "Monthly strategy call"] },
  { name: "Authority", price: "26,999", featured: false, features: ["30 Social Media Posts", "8 Video Edits", "Full SEO + Blog Content", "Priority support", "Bi-weekly strategy calls", "Growth roadmap document"] },
];

const addons = [
  { name: "Reel / Short Edit", desc: "Up to 60 sec · Colour grade + captions", price: "₹1,000" },
  { name: "Long-form Video Edit", desc: "Full edit + SFX · High-quality storytelling", price: "₹4,000" },
  { name: "5-Page Custom Website", desc: "Mobile-first · SEO-ready · Hand-coded", price: "₹8000-10000" },
  { name: "SEO Audit", desc: "Full site analysis + action plan report", price: "₹3,999" },
];

const faqs = [
  { q: "Do you require long-term contracts?", a: "No. All monthly plans are flexible. You can cancel with 15 days notice. We earn your loyalty by delivering results, not by locking you in." },
  { q: "How soon will I see results?", a: "SEO typically shows measurable results in 60–90 days. Social media growth and video views can happen much faster — some clients saw significant growth within the first month." },
  { q: "What types of businesses do you work with?", a: "We work with restaurants, hotels, real estate professionals, YouTubers, e-commerce brands, local businesses, and service providers across Bengaluru and beyond." },
  { q: "Can I upgrade or downgrade my plan?", a: "Yes, you can switch plans at any time. We'll prorate the difference and adjust your services from the next billing cycle." },
];

export default function PricingPage() {
  useReveal();
  useScrollScale();
  useStaggerAnimation();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <section style={{ padding: "160px 0 80px", borderBottom: "1px solid var(--border)", position: "relative", overflow: "hidden" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="section-label reveal">Transparent Pricing</div>
          <h1 className="reveal" style={{ animation: "fadeInUp 0.8s ease-out 0.2s backwards" }}>Simple Plans. Real Results.</h1>
          <p className="reveal" style={{ color: "var(--muted)", fontSize: "1.1rem", maxWidth: 500, marginTop: 16, animation: "fadeInUp 0.8s ease-out 0.4s backwards" }}>No hidden fees. No lock-in contracts. Cancel anytime if we're not delivering.</p>
        </div>
      </section>

      {/* Plans */}
      <section style={{ position: "relative", overflow: "hidden", padding: "80px 0" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="section-label reveal">Monthly Growth Plans</div>
          <p className="reveal" style={{ color: "var(--muted)", maxWidth: 600, marginBottom: 60, fontSize: "1rem", lineHeight: 1.8 }}>
            Click any card to explore features. Each plan includes dedicated support and flexibility to grow with your business.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 32 }} data-stagger>
            {plans.map((plan, i) => (
              <div key={i} data-stagger-item className="reveal scroll-scale" style={{ animation: `fadeInUp 0.8s ease-out ${0.2 + i * 0.15}s backwards` }}>
                <FlipCard data={{
                  id: plan.name,
                  name: plan.name,
                  price: plan.price,
                  featured: plan.featured,
                  features: plan.features,
                  icon: i === 0 ? "🚀" : i === 1 ? "⭐" : "👑",
                }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section style={{ background: "var(--dark)", borderTop: "1px solid var(--border)", position: "relative", overflow: "hidden" }}>

        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="section-label reveal">One-Off & Add-On Services</div>
          <h2 className="reveal">Pay Only for What You Need</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 20, marginTop: 60 }} data-stagger>
            {addons.map((a, i) => (
              <div key={i} data-stagger-item className={`reveal reveal-delay-${i % 2} scroll-scale`}
                style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "28px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", transition: "all var(--transition)", animation: `fadeInUp 0.8s ease-out ${0.2 + (i % 2) * 0.15}s backwards` }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(240,165,0,0.4)"; (e.currentTarget as HTMLElement).style.transform = "translateX(6px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.transform = ""; }}>
                <div>
                  <div style={{ fontWeight: 500, marginBottom: 4 }}>{a.name}</div>
                  <div style={{ color: "var(--muted)", fontSize: "0.85rem" }}>{a.desc}</div>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", color: "var(--gold)", whiteSpace: "nowrap", marginLeft: 20 }}>{a.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ borderTop: "1px solid var(--border)" }}>
        <div className="container" style={{ maxWidth: 800 }}>
          <div className="section-label reveal">Common Questions</div>
          <h2 className="reveal" style={{ marginBottom: 48 }}>FAQ</h2>
          {faqs.map((faq, i) => (
            <div key={i} className="reveal" style={{ borderBottom: "1px solid var(--border)", animation: `fadeInUp 0.8s ease-out ${0.2 + i * 0.1}s backwards` }}>
              <div onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{ padding: "24px 0", fontWeight: 500, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", transition: "all 0.3s", color: openFaq === i ? "var(--gold)" : "var(--white)" }}>
                {faq.q}
                <span style={{ color: "var(--gold)", fontSize: "1.4rem", transform: openFaq === i ? "rotate(45deg)" : "none", transition: "transform 0.3s", display: "block" }}>+</span>
              </div>
              {openFaq === i && (
                <div style={{ color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.8, paddingBottom: 24, animation: "fadeInDown 0.4s ease-out" }}>{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ borderTop: "1px solid var(--border)" }}>
        <div className="container">
          <div className="card reveal scroll-scale" style={{ textAlign: "center", padding: "80px 40px" }}>
            <a href="/#contact" className="btn btn-primary">Book Free Audit →</a>
          </div>
        </div>
      </section>
    </>
  );
}
