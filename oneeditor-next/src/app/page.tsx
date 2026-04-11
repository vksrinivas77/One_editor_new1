"use client";

import {
  useCounter,
  useHeroAnimation,
  useMarquee,
  useMouseGlow,
  usePageProgress,
  useParallax,
  useReveal,
  useScrollScale,
  useStaggerAnimation,
  useTextReveal,
} from "../components/useAnimations";
import { Sparkles } from "../components/Sparkles";

const stats = [
  { count: 5, suffix: "M+", label: "Views generated across campaigns" },
  { count: 13, suffix: "K", label: "Followers gained for one restaurant brand" },
  { count: 3, suffix: "x", label: "Average enquiry lift in 90 days" },
  { count: 590, suffix: "K+", label: "Followers managed across active accounts" },
];

const services = [
  {
    title: "Cinematic short-form",
    description:
      "Reels, shorts, hooks, pacing, subtitles, and cuts built to stop the scroll in the first two seconds.",
    accent: "Velocity edit",
  },
  {
    title: "Search visibility systems",
    description:
      "Local SEO, on-page structure, Google Business Profile tuning, and pages that help customers find you first.",
    accent: "Search lift",
  },
  {
    title: "Web experiences with intent",
    description:
      "Fast websites with message clarity, story-led sections, and conversion paths that actually guide decisions.",
    accent: "Signal site",
  },
];

const principles = [
  {
    index: "01",
    title: "Reveal, don't dump",
    text: "We choreograph message, motion, and hierarchy so the story unfolds in sequence instead of shouting all at once.",
  },
  {
    index: "02",
    title: "Motion with purpose",
    text: "Every animation carries information: what matters, what changed, where to look next, and when to take action.",
  },
  {
    index: "03",
    title: "Brand before template",
    text: "We build atmospheres, not generic pages. Tone, rhythm, contrast, and interaction all reinforce your identity.",
  },
];

const testimonials = [
  {
    quote:
      "Our Instagram moved from nearly invisible to consistently booked out. The content suddenly felt premium and unmistakably ours.",
    name: "Ramesh N.",
    role: "The Masala Table",
  },
  {
    quote:
      "Enquiries started sounding different. People came in already trusting the brand because the site and social presence finally matched our quality.",
    name: "Priya R.",
    role: "Real Estate Consultant",
  },
];

const tickerItems = [
  "Editorial motion design",
  "Text reveals",
  "Launch films",
  "SEO systems",
  "Web storytelling",
  "Luxury hospitality visuals",
  "Restaurant growth loops",
  "Creator brand worlds",
];

export default function Home() {
  useReveal();
  useCounter();
  useMarquee();
  usePageProgress();
  useHeroAnimation();
  useScrollScale();
  useStaggerAnimation();
  useTextReveal();
  useMouseGlow();
  useParallax();

  return (
    <>
      <div className="page-progress" />

      <section className="home-hero" id="home">
        <div className="hero-noise" />
        <div className="hero-orb hero-orb-left" data-parallax="0.18" />
        <div className="hero-orb hero-orb-right" data-parallax="0.12" />
        <div className="hero-grid-lines" />
        <div className="hero-particles" aria-hidden="true">
          <Sparkles
            density={1400}
            color="#f7f2e8"
            size={1.2}
            minSize={0.35}
            speed={0.7}
            opacity={0.85}
          />
        </div>

        <div className="container hero-shell">
          <div className="hero-copy">
            <div className="eyebrow-pill hero-animate">
              <span className="eyebrow-dot" />
              Bengaluru growth studio
            </div>

            <h1 className="hero-title hero-animate">
              <span data-text-reveal>We turn quiet brands into impossible-to-ignore stories.</span>
            </h1>

            <p className="hero-description hero-animate">
              OneEditor builds cinematic content systems, search-ready websites,
              and motion-led brand experiences for restaurants, hotels, real
              estate teams, creators, and ambitious local businesses.
            </p>

            <div className="hero-actions hero-animate">
              <a href="#contact" className="btn btn-primary">
                Start the brand glow-up
              </a>
              <a href="/services" className="btn btn-outline">
                Explore services
              </a>
            </div>

            <div className="hero-proof hero-animate">
              <div>
                <strong>Strategy + motion + growth</strong>
                <span>Built as one continuous experience.</span>
              </div>
              <div>
                <strong>Not another agency template</strong>
                <span>Sharper visuals, cleaner message, better recall.</span>
              </div>
            </div>
          </div>

          <div className="hero-stage">
            <div className="hero-stage-card stage-primary scroll-scale">
              <div className="stage-card-topline">Live campaign pulse</div>
              <div className="stage-main-metric">
                <span>247%</span>
                <p>Average engagement lift after redesign and content reset</p>
              </div>
              <div className="stage-bars">
                <span className="bar bar-one" />
                <span className="bar bar-two" />
                <span className="bar bar-three" />
              </div>
            </div>

            <div className="hero-stage-card stage-floating stage-copy" data-parallax="0.1">
              <span>Text reveal sequence</span>
              <p>Hook. Pause. Proof. Desire. Action.</p>
            </div>

            <div className="hero-stage-card stage-floating stage-proof" data-parallax="0.14">
              <span>Brand atmosphere</span>
              <p>Editorial layouts, layered light, tactile depth, and bold pacing.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ticker-band">
        <div className="marquee-track" data-speed="36">
          {tickerItems.map((item, index) => (
            <span key={`${item}-${index}`} className="ticker-item">
              <span className="ticker-star" />
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="services-showcase">
        <div className="container">
          <div className="section-heading-wrap reveal">
            <div className="section-label">Signature experiences</div>
            <h2>Motion-heavy storytelling that still converts.</h2>
            <p className="section-intro">
              The work is designed to feel cinematic and premium, but every
              flourish still serves clarity, trust, and action.
            </p>
          </div>

          <div className="services-grid" data-stagger>
            {services.map((service) => (
              <article
                key={service.title}
                className="feature-panel reveal"
                data-stagger-item
                data-mouse-glow
              >
                <span className="feature-accent">{service.accent}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-strip">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={stat.label} className={`stat-cell reveal reveal-delay-${index}`}>
              <div
                className="stat-value"
                data-count={stat.count}
                data-suffix={stat.suffix}
              >
                0
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="principles-section">
        <div className="container principles-layout">
          <div className="principles-copy reveal">
            <div className="section-label">How it feels</div>
            <h2>
              Designed like a launch film.
              <br />
              Built like a growth system.
            </h2>
            <p className="section-intro">
              We mix editorial typography, deliberate pacing, layered motion,
              and structural clarity so visitors feel momentum from the first
              frame to the final call to action.
            </p>
          </div>

          <div className="principles-stack" data-stagger>
            {principles.map((item) => (
              <article
                key={item.index}
                className="principle-card reveal scroll-scale"
                data-stagger-item
              >
                <div className="principle-index">{item.index}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="container">
          <div className="section-heading-wrap reveal">
            <div className="section-label">Client signal</div>
            <h2>When the presentation gets sharper, the market responds.</h2>
          </div>

          <div className="testimonial-grid" data-stagger>
            {testimonials.map((item) => (
              <article key={item.name} className="testimonial-card reveal" data-stagger-item>
                <div className="quote-mark">"</div>
                <p>{item.quote}</p>
                <div className="testimonial-meta">
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section" id="contact">
        <div className="container">
          <div className="cta-panel reveal scroll-scale">
            <div className="section-label">Ready to launch</div>
            <h2 data-text-reveal>Let's build something people remember instantly.</h2>
            <p>
              If your brand already does great work, the next move is making it
              feel unforgettable online.
            </p>
            <a href="mailto:hello@oneeditor.in" className="btn btn-primary">
              Book your free growth audit
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
