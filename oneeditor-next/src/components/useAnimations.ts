"use client";
import { useEffect, useRef } from "react";

export function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export function useCounter() {
  useEffect(() => {
    const counters = document.querySelectorAll("[data-count]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const el = entry.target as HTMLElement;
        if (entry.isIntersecting && !el.dataset.counted) {
          el.dataset.counted = "true";
          const target = parseInt(el.dataset.count || "0");
          const suffix = el.dataset.suffix || "";
          const duration = 1800;
          const step = target / (duration / 16);
          let current = 0;
          const timer = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = Math.floor(current) + suffix;
          }, 16);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);
}

export function useMarquee() {
  useEffect(() => {
    const tracks = document.querySelectorAll(".marquee-track");
    tracks.forEach((track) => {
      const el = track as HTMLElement;
      const content = el.innerHTML;
      el.innerHTML = content + content;
      const speed = parseFloat(el.dataset.speed || "30");
      const totalWidth = el.scrollWidth / 2;
      el.style.animation = `marquee ${totalWidth / speed}s linear infinite`;
    });
    const style = document.createElement("style");
    style.textContent = `@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
    @keyframes floatOrb { from { transform: translateY(0px); } to { transform: translateY(-30px); } }
    @keyframes pulse { 0%,100%{opacity:0.6}50%{opacity:1} }`;
    document.head.appendChild(style);
    return () => {
      if (document.head.contains(style)) {
        document.head.removeChild(style);
      }
    };
  }, []);
}

export function usePageProgress() {
  useEffect(() => {
    const bar = document.querySelector(".page-progress") as HTMLElement;
    if (!bar) return;
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (scrollTop / docHeight) * 100 + "%";
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
}

export function useHeroAnimation() {
  useEffect(() => {
    const elements = document.querySelectorAll(".hero-animate");
    elements.forEach((el, i) => {
      const e = el as HTMLElement;
      e.style.opacity = "0";
      e.style.transform = "translateY(30px)";
      e.style.transition = `opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${i * 0.15 + 0.2}s, transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${i * 0.15 + 0.2}s`;
      setTimeout(() => { e.style.opacity = "1"; e.style.transform = "translateY(0)"; }, 100);
    });
  }, []);
}

export function useScrollScale() {
  useEffect(() => {
    const elements = document.querySelectorAll(".scroll-scale");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).style.transform = "scale(1)";
          (entry.target as HTMLElement).style.opacity = "1";
        }
      });
    }, { threshold: 0.2 });
    elements.forEach((el) => {
      (el as HTMLElement).style.transform = "scale(0.95)";
      (el as HTMLElement).style.opacity = "0.8";
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
}

export function useParallax() {
  useEffect(() => {
    const parallaxElements = document.querySelectorAll("[data-parallax]");
    const onScroll = () => {
      parallaxElements.forEach((el) => {
        const speed = parseFloat((el as HTMLElement).dataset.parallax || "0.5");
        const rect = el.getBoundingClientRect();
        const offset = rect.top * speed;
        (el as HTMLElement).style.transform = `translateY(${offset}px)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
}

export function useLazyLoad() {
  useEffect(() => {
    const images = document.querySelectorAll("img[data-lazy]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target as HTMLImageElement;
          img.src = img.dataset.lazy || "";
          img.removeAttribute("data-lazy");
          (entry.target as HTMLElement).style.animation = "fadeIn 0.6s ease-in-out";
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "50px" });
    images.forEach((img) => observer.observe(img));
    return () => observer.disconnect();
  }, []);
}

export function useStaggerAnimation() {
  useEffect(() => {
    const containers = document.querySelectorAll("[data-stagger]");
    containers.forEach((container) => {
      const items = container.querySelectorAll("[data-stagger-item]");
      items.forEach((item, index) => {
        const delay = index * 0.1;
        (item as HTMLElement).style.animation = `fadeInUp 0.8s ease-out ${delay}s backwards`;
      });
    });
  }, []);
}

export function useMouseGlow() {
  useEffect(() => {
    const glowElements = document.querySelectorAll("[data-mouse-glow]");
    glowElements.forEach((el) => {
      const element = el as HTMLElement;
      element.addEventListener("mousemove", (e: MouseEvent) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        element.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(240,165,0,0.1) 0%, transparent 80%), var(--card)`;
      });
      element.addEventListener("mouseleave", () => {
        element.style.background = "var(--card)";
      });
    });
  }, []);
}

export function useTextReveal() {
  useEffect(() => {
    const revealText = () => {
      const elements = document.querySelectorAll("[data-text-reveal]");
      elements.forEach((el) => {
        const text = (el as HTMLElement).textContent || "";
        const words = text.split(" ");
        let html = "";
        
        words.forEach((word, index) => {
          const delay = index * 0.6;
          html += `<span class="word-reveal" style="animation-delay: ${delay}s;">${word}</span>`;
          if (index < words.length - 1) html += " ";
        });
        
        (el as HTMLElement).innerHTML = html;
      });
    };

    // Use Intersection Observer to trigger reveals on scroll
    const elements = document.querySelectorAll("[data-text-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const text = el.getAttribute("data-original-text") || el.textContent || "";
            
            if (!el.getAttribute("data-original-text")) {
              el.setAttribute("data-original-text", text);
            }
            
            const words = text.split(" ");
            let html = "";
            
            words.forEach((word, index) => {
              const delay = index * 0.6;
              html += `<span class="word-reveal" style="animation-delay: ${delay}s;">${word}</span>`;
              if (index < words.length - 1) html += " ";
            });
            
            el.innerHTML = html;
            // Don't unobserve so it triggers again on scroll up/down
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    
    // Initial reveal on mount
    revealText();
    
    return () => observer.disconnect();
  }, []);
}
