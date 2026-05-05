import { Github, Linkedin, Code2 } from "lucide-react";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Certificates", href: "#certificates" },
  { label: "Skills", href: "#skills" },
];

const socialLinks = [
  { icon: Github, href: "https://github.com/BharathPESU", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/bharath-cd-97b128340", label: "LinkedIn" },
  { icon: Code2, href: "https://leetcode.com/234bharathcd", label: "LeetCode" },
];

export default function Footer() {
  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="w-full border-t border-[#262626]"
      style={{ background: "#0A0A0A" }}
    >
      <div className="max-w-[1200px] mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="font-mono text-[12px] text-[#737373]">
          &copy; 2025 Bharath CD
        </p>

        <div className="flex items-center gap-6">
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleClick(link.href);
              }}
              className="text-[13px] text-[#737373] hover:text-white transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="text-[#737373] hover:text-white transition-colors duration-200"
            >
              <link.icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
