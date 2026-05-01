"use client";

import { useState } from "react";

interface PortfolioCardProps {
  id: string;
  title: string;
  fileId: string;
  onPlay: (fileId: string, title: string) => void;
}

export default function PortfolioCard({
  id,
  title,
  fileId,
  onPlay,
}: PortfolioCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="portfolio-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onPlay(fileId, title)}
    >
      <div className="portfolio-thumbnail">
        <img
          src={`https://drive.google.com/thumbnail?id=${fileId}&sz=w400`}
          alt={title}
          className="portfolio-image"
        />
        <div className="portfolio-overlay">
          <div className="play-button">
            <svg
              width="48"
              height="48"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="24" cy="24" r="24" fill="currentColor" />
              <path
                d="M18 14v20l14-10L18 14z"
                fill="rgba(0, 0, 0, 0.9)"
              />
            </svg>
          </div>
        </div>
      </div>
      <div className="portfolio-info">
        <h3 className="portfolio-title">{title}</h3>
        <p className="portfolio-meta">Click to watch</p>
      </div>
    </div>
  );
}
