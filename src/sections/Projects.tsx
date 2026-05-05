import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { projects } from "@/data/portfolio";

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const [currentImage, setCurrentImage] = useState(0);
  const [hovered, setHovered] = useState(false);

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImage((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImage(
      (prev) => (prev - 1 + project.images.length) % project.images.length
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="rounded-lg overflow-hidden transition-all duration-300"
        style={{
          background: "#141414",
          border: `1px solid ${hovered ? "#404040" : "#262626"}`,
          transform: hovered ? "translateY(-4px)" : "translateY(0)",
          boxShadow: hovered ? "0 8px 32px rgba(0,0,0,0.3)" : "none",
        }}
      >
        {/* Image Carousel */}
        <div className="relative aspect-video overflow-hidden">
          <img
            src={project.images[currentImage]}
            alt={`${project.title} screenshot ${currentImage + 1}`}
            className="w-full h-full object-cover transition-transform duration-500"
            style={{ transform: hovered ? "scale(1.02)" : "scale(1)" }}
          />

          {/* Carousel Controls */}
          <div className="absolute inset-0 flex items-center justify-between px-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={prevImage}
              className="w-8 h-8 rounded-full bg-[rgba(0,0,0,0.6)] flex items-center justify-center text-white hover:bg-[rgba(0,0,0,0.8)] transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={nextImage}
              className="w-8 h-8 rounded-full bg-[rgba(0,0,0,0.6)] flex items-center justify-center text-white hover:bg-[rgba(0,0,0,0.8)] transition-colors"
              aria-label="Next image"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {project.images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentImage(i);
                }}
                className="w-2 h-2 rounded-full transition-all duration-300"
                style={{
                  background:
                    i === currentImage
                      ? "#D97706"
                      : "rgba(255,255,255,0.4)",
                }}
                aria-label={`Go to image ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between">
            <h3 className="text-[20px] font-semibold tracking-[-0.01em] text-white">
              {project.title}
            </h3>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#737373] hover:text-white transition-colors"
                aria-label="View on GitHub"
              >
                <ExternalLink size={18} />
              </a>
            )}
          </div>
          <p className="mt-2 text-[13px] leading-relaxed text-[#A3A3A3] line-clamp-2">
            {project.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] px-2.5 py-1 rounded"
                style={{ background: "#1E1E1E", color: "#06B6D4" }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="w-full px-6" style={{ padding: "120px 0" }}>
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#D97706]">
            FEATURED WORK
          </p>
          <h2 className="mt-2 text-[clamp(32px,5vw,64px)] font-bold tracking-[-0.02em] text-white">
            Projects
          </h2>
          <p className="mt-3 text-[15px] text-[#A3A3A3] max-w-[500px]">
            A showcase of full-stack applications, AI/ML prototypes, and IoT
            platforms built with modern technologies.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
