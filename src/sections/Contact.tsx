import { motion } from "framer-motion";
import { Github, Linkedin, Code2, Mail, MapPin, Phone } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/BharathPESU",
    href: personalInfo.github,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/bharath-cd",
    href: personalInfo.linkedin,
  },
  {
    icon: Code2,
    label: "LeetCode",
    value: "leetcode.com/234bharathcd",
    href: personalInfo.leetcode,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="w-full px-6"
      style={{ background: "#0A0A0A", padding: "120px 0 80px" }}
    >
      <div className="max-w-[900px] mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#D97706]">
            GET IN TOUCH
          </p>
          <h2 className="mt-2 text-[clamp(32px,5vw,64px)] font-bold tracking-[-0.02em] text-white">
            Let's Connect
          </h2>
          <p className="mt-3 text-[15px] text-[#A3A3A3] max-w-[500px] mx-auto">
            Open to opportunities, collaborations, and interesting conversations
            about technology.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-[600px] mx-auto">
          {contactLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-center gap-4 p-5 rounded-lg border border-[#262626] hover:border-[#404040] transition-all duration-300 text-left group"
              style={{ background: "#141414" }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-300"
                style={{ background: "#1E1E1E" }}
              >
                <link.icon
                  size={18}
                  className="text-[#737373] group-hover:text-[#D97706] transition-colors"
                />
              </div>
              <div>
                <p className="text-[12px] font-mono uppercase tracking-wider text-[#737373]">
                  {link.label}
                </p>
                <p className="text-[14px] text-white mt-0.5">{link.value}</p>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 flex items-center justify-center gap-6 text-[#737373]"
        >
          <div className="flex items-center gap-2 text-[13px]">
            <MapPin size={14} />
            <span>Bengaluru, India</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-[#404040]" />
          <div className="flex items-center gap-2 text-[13px]">
            <Phone size={14} />
            <span>+91 90369 31479</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
