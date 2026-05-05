import { motion } from "framer-motion";
import { Trophy, Award } from "lucide-react";
import { achievements } from "@/data/portfolio";

const badgeStyles = {
  amber: { bg: "rgba(217, 119, 6, 0.15)", text: "#F59E0B", border: "rgba(217, 119, 6, 0.3)" },
  blue: { bg: "rgba(59, 130, 246, 0.15)", text: "#3B82F6", border: "rgba(59, 130, 246, 0.3)" },
};

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="w-full px-6"
      style={{ background: "#141414", padding: "120px 0" }}
    >
      <div className="max-w-[900px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#D97706]">
            RECOGNITION
          </p>
          <h2 className="mt-2 text-[clamp(32px,5vw,64px)] font-bold tracking-[-0.02em] text-white">
            Achievements
          </h2>
          <p className="mt-3 text-[15px] text-[#A3A3A3] max-w-[500px]">
            Hackathon wins and national-level finalist rankings among hundreds
            of thousands of participants.
          </p>
        </motion.div>

        <div className="mt-12 relative">
          {/* Vertical Line */}
          <div
            className="absolute left-[19px] md:left-[27px] top-0 bottom-0 w-px"
            style={{ background: "#262626" }}
          />

          {achievements.map((ach, i) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="relative flex gap-4 md:gap-6 mb-10 last:mb-0"
            >
              {/* Dot */}
              <div className="flex-shrink-0 relative z-10">
                <div
                  className="w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center"
                  style={{
                    background:
                      ach.badgeColor === "amber" ? "#D97706" : "#3B82F6",
                  }}
                >
                  {ach.icon === "trophy" ? (
                    <Trophy size={20} className="text-white" />
                  ) : (
                    <Award size={20} className="text-white" />
                  )}
                </div>
              </div>

              {/* Content Card */}
              <div
                className="flex-1 rounded-lg p-5 md:p-6"
                style={{
                  background: "#0A0A0A",
                  border: "1px solid #262626",
                }}
              >
                <div className="flex items-start justify-between flex-wrap gap-2">
                  <h3 className="text-[18px] md:text-[20px] font-semibold text-white">
                    {ach.title}
                  </h3>
                  <span
                    className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded"
                    style={{
                      background: badgeStyles[ach.badgeColor].bg,
                      color: badgeStyles[ach.badgeColor].text,
                      border: `1px solid ${badgeStyles[ach.badgeColor].border}`,
                    }}
                  >
                    {ach.badge}
                  </span>
                </div>

                <p className="mt-2 text-[13px] md:text-[14px] leading-relaxed text-[#A3A3A3]">
                  {ach.description}
                </p>

                <div className="mt-4 flex gap-6">
                  {ach.stats.map((stat) => (
                    <div key={stat.label}>
                      <p
                        className="font-mono text-[20px] md:text-[28px] font-bold"
                        style={{
                          color:
                            ach.badgeColor === "amber"
                              ? "#F59E0B"
                              : "#3B82F6",
                        }}
                      >
                        {stat.value}
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#737373]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-3 font-mono text-[11px] text-[#737373]">
                  {ach.date}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
