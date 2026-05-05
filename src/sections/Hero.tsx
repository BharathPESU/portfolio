import { motion } from "framer-motion";
import { Github, Linkedin, Code2, Mail, Download } from "lucide-react";
import Carousel3D from "@/components/Carousel3D";
import { personalInfo } from "@/data/portfolio";

const socialLinks = [
  { icon: Github, href: personalInfo.github, label: "GitHub" },
  { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
  { icon: Code2, href: personalInfo.leetcode, label: "LeetCode" },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden"
      style={{ height: "100vh" }}
    >
      <Carousel3D />

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <h1
            className="font-extrabold text-white tracking-[-0.04em] leading-none"
            style={{
              fontSize: "clamp(48px, 8vw, 120px)",
              textShadow: "0 0 80px rgba(0,0,0,0.8)",
            }}
          >
            {personalInfo.name}
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="mt-4 text-[18px] font-medium tracking-tight"
          style={{ color: "#D97706" }}
        >
          {personalInfo.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          className="mt-6 text-[15px] leading-relaxed max-w-[560px] text-center"
          style={{ color: "#A3A3A3" }}
        >
          {personalInfo.bio}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
          className="mt-8 flex items-center gap-4 flex-wrap justify-center"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-[#D97706] text-black font-semibold text-[14px] px-7 py-3 rounded-md hover:bg-[#F59E0B] hover:scale-105 transition-all duration-200"
          >
            View Projects
          </a>
          <a
            href={personalInfo.resume}
            download
            className="flex items-center gap-2 border border-[#404040] text-white font-semibold text-[14px] px-7 py-3 rounded-md hover:bg-[#1E1E1E] transition-all duration-200"
          >
            <Download size={16} />
            Download Resume
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.8 }}
          className="mt-8 flex items-center gap-3"
        >
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
              style={{ background: "#1E1E1E", color: "#737373" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#404040";
                (e.currentTarget as HTMLAnchorElement).style.color = "#FFFFFF";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#1E1E1E";
                (e.currentTarget as HTMLAnchorElement).style.color = "#737373";
              }}
            >
              <link.icon size={18} />
            </a>
          ))}
        </motion.div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-32 z-10"
        style={{
          background: "linear-gradient(to bottom, transparent, #0A0A0A)",
        }}
      />
    </section>
  );
}
