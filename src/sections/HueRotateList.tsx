import { useState, useRef } from "react";
import { motion } from "framer-motion";

const projectNames = ["AgriSense", "CareerLens", "PeerLink", "META", "More Coming Soon..."];

export default function HueRotateList() {
  const listRef = useRef<HTMLUListElement>(null);
  const [hue, setHue] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLUListElement>) => {
    if (!listRef.current) return;
    const rect = listRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    setHue(Math.floor(x * 360));
  };

  const handleMouseLeave = () => {
    setHue(0);
  };

  const handleClick = (name: string) => {
    if (name === "More Coming Soon...") return;
    const el = document.querySelector(`#projects`);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="w-full px-6" style={{ background: "#0A0A0A", padding: "80px 0" }}>
      <div className="max-w-[900px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#D97706]">
            EXPLORE
          </p>
          <h2 className="mt-2 text-[clamp(24px,3vw,40px)] font-bold tracking-[-0.02em] text-white">
            Quick Navigate
          </h2>
          <p className="mt-2 text-[13px] text-[#737373]">
            Hover and move your cursor to see the color effect. Click to navigate.
          </p>
        </motion.div>

        <ul
          ref={listRef}
          className="list-none p-0 m-0"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {projectNames.map((name, i) => (
            <motion.li
              key={name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="border-b border-[#262626] py-5 cursor-pointer transition-all duration-300 hover:pl-3"
              style={{
                filter: `hue-rotate(${hue}deg)`,
                color: "#FFFFFF",
              }}
              onClick={() => handleClick(name)}
            >
              <span className="font-semibold text-[clamp(24px,4vw,40px)] tracking-tight">
                {name}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
