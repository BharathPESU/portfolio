import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  Cloud,
  Brain,
  Cpu,
  Database,
} from "lucide-react";
import { skills } from "@/data/portfolio";

const categoryIcons: Record<string, React.ElementType> = {
  Programming: Code2,
  "Web Development": Globe,
  "Cloud & DevOps": Cloud,
  "AI/ML": Brain,
  IoT: Cpu,
  Databases: Database,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="w-full px-6"
      style={{ background: "#141414", padding: "120px 0" }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#D97706]">
            EXPERTISE
          </p>
          <h2 className="mt-2 text-[clamp(32px,5vw,64px)] font-bold tracking-[-0.02em] text-white">
            Tech Stack
          </h2>
          <p className="mt-3 text-[15px] text-[#A3A3A3] max-w-[500px]">
            Technologies and tools I work with across full-stack development,
            AI/ML, cloud, and IoT.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => {
            const Icon = categoryIcons[skill.category] || Code2;
            return (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="rounded-xl p-7 transition-all duration-300 border border-[#262626] hover:border-[#404040]"
                style={{ background: "#0A0A0A" }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  style={{ background: `${skill.color}20` }}
                >
                  <Icon size={20} style={{ color: skill.color }} />
                </div>
                <h4 className="text-[16px] font-semibold text-white mb-3">
                  {skill.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-[11px] px-3 py-1.5 rounded"
                      style={{
                        background: "#1E1E1E",
                        color: "#A3A3A3",
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
