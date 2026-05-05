import { useRef, useEffect } from "react";
import { carouselWords as words } from "@/data/portfolio";

interface RingConfig {
  id: string;
  items: string[];
  tilt: number;
  radius: number;
  fontSize: string;
  opacity: number;
  animDuration: number;
}

function createItems(count: number): string[] {
  return Array.from({ length: count }, (_, i) => words[i % words.length]);
}

const ringsConfig: RingConfig[] = [
  { id: "r1", items: createItems(48), tilt: -15, radius: 300, fontSize: "18px", opacity: 0.25, animDuration: 48 },
  { id: "r2", items: createItems(48), tilt: 10, radius: 340, fontSize: "14px", opacity: 0.18, animDuration: 32 },
  { id: "r3", items: createItems(48), tilt: -5, radius: 380, fontSize: "20px", opacity: 0.22, animDuration: 56 },
  { id: "r4", items: createItems(48), tilt: 20, radius: 420, fontSize: "12px", opacity: 0.14, animDuration: 40 },
  { id: "r5", items: createItems(48), tilt: 0, radius: 460, fontSize: "24px", opacity: 0.30, animDuration: 64 },
  { id: "r6", items: createItems(48), tilt: -25, radius: 500, fontSize: "10px", opacity: 0.12, animDuration: 28 },
  { id: "r7", items: createItems(48), tilt: 15, radius: 540, fontSize: "16px", opacity: 0.20, animDuration: 44 },
];

export default function Carousel3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const vCenter = window.innerHeight / 2;
      const cRect = container.getBoundingClientRect();
      const cCenter = cRect.top + cRect.height / 2;
      const speedFactor = Math.max(
        0.1,
        1 - Math.min(Math.abs(vCenter - cCenter), vCenter) / vCenter
      );

      const ringEls = container.querySelectorAll<HTMLDivElement>(".carousel-ring");
      ringEls.forEach((el, i) => {
        const ring = ringsConfig[i];
        if (!ring) return;
        const currentDuration = ring.animDuration / speedFactor;
        el.style.animationDuration = `${currentDuration}s`;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden"
      style={{ background: "#0A0A0A" }}
    >
      <section
        className="absolute inset-0 flex items-center justify-center"
        style={{ perspective: "800px", transformStyle: "preserve-3d" }}
      >
        {ringsConfig.map((ring) => (
          <div
            key={ring.id}
            className="carousel-ring absolute"
            style={{
              transformStyle: "preserve-3d",
              transform: `rotateX(${ring.tilt}deg) rotateY(0deg)`,
              animation: `spin-ring-${ring.id} ${ring.animDuration}s linear infinite`,
              willChange: "transform",
            }}
          >
            {ring.items.map((item, index) => {
              const angle = (360 / ring.items.length) * index;
              const isSecondHalf = index >= ring.items.length / 2;
              return (
                <div
                  key={index}
                  className="absolute top-1/2 left-1/2 select-none uppercase font-bold whitespace-nowrap hover:opacity-100 transition-opacity duration-300"
                  style={{
                    transform: `rotateY(${angle}deg) translateZ(${ring.radius}px) translate(-50%, -50%)`,
                    backfaceVisibility: "hidden",
                    fontSize: ring.fontSize,
                    opacity: ring.opacity,
                    color: "rgba(255,255,255,0.8)",
                    animation: isSecondHalf
                      ? `spin-item-${ring.id} ${ring.animDuration}s linear infinite reverse`
                      : undefined,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.opacity = "1";
                    (e.currentTarget as HTMLDivElement).style.textShadow = "0 0 10px rgba(217, 119, 6, 0.5)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.opacity = `${ring.opacity}`;
                    (e.currentTarget as HTMLDivElement).style.textShadow = "none";
                  }}
                >
                  {item}
                </div>
              );
            })}
          </div>
        ))}
      </section>
    </div>
  );
}
