"use client";

import { useState } from "react";
import PortfolioHero from "../../components/PortfolioHero";
import PortfolioCard from "../../components/PortfolioCard";
import VideoPlayer from "../../components/VideoPlayer";
import { useReveal } from "../../components/useAnimations";

const portfolio = [
  {
    id: "1",
    title: "Premium Short-Form Video Edit",
    fileId: "10Puv2bfaTJJOesARNINd5c5Hw9FC8DH6",
  },
  {
    id: "2",
    title: "College",
    fileId: "1N_6GiUFlpeuOqkojMzznauzU6G-ZIOX1",
  },
  {
    id: "3",
    title: "M7S London",
    fileId: "1xY49hlEzSjMWjJEkQZw4AS9AWB4IQrMV",
  },
  {
    id: "4",
    title: "Corporate Brand Showcase",
    fileId: "16DqHHLQ7eJQWzJlZIPPyVbfbJoWjDfJq",
  },
];

const heroVideoId = "10Puv2bfaTJJOesARNINd5c5Hw9FC8DH6";

export default function PortfolioPage() {
  const [selectedVideo, setSelectedVideo] = useState<{
    fileId: string;
    title: string;
  } | null>(null);

  useReveal();

  return (
    <>
      <PortfolioHero backgroundFileId={heroVideoId} />

      <section className="portfolio-section">
        <div className="container">
          <div className="portfolio-header reveal">
            <div className="section-heading-wrap">
              <h2>Featured Work</h2>
              <p className="section-intro">
                A curated selection of our most impactful video projects and creative work.
              </p>
            </div>
          </div>

          <div className="portfolio-grid">
            {portfolio.map((video, index) => (
              <div key={video.id} className={`reveal reveal-delay-${index % 4}`}>
                <PortfolioCard
                  id={video.id}
                  title={video.title}
                  fileId={video.fileId}
                  onPlay={(fileId, title) => {
                    setSelectedVideo({ fileId, title });
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedVideo && (
        <VideoPlayer
          fileId={selectedVideo.fileId}
          title={selectedVideo.title}
          onClose={() => setSelectedVideo(null)}
        />
      )}
    </>
  );
}
