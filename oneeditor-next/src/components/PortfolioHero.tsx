"use client";

import { useParallax } from "./useAnimations";

interface PortfolioHeroProps {
  backgroundFileId: string;
}

export default function PortfolioHero({
  backgroundFileId,
}: PortfolioHeroProps) {
  useParallax();

  return (
    <div className="portfolio-hero">
      <div className="portfolio-hero-background">
        <iframe
          src={`https://drive.google.com/file/d/${backgroundFileId}/preview`}
          className="portfolio-hero-video"
          allow="autoplay"
          loading="lazy"
        />
        <div className="portfolio-hero-overlay" />
      </div>

      <div className="portfolio-hero-content">
        <div className="container">
          <div className="portfolio-hero-text">
            <span className="section-label">
              Our Creative Portfolio
            </span>
            <h1 className="portfolio-hero-title">
              Work That
              <span className="gold"> Moves</span>
            </h1>
            <p className="portfolio-hero-description">
              Cinematic edits, compelling narratives, and visual excellence
              that captures attention and drives results.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
