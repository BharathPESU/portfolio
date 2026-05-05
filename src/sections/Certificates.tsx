import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { certificates, skillBadges } from "@/data/portfolio";

export default function Certificates() {
  const [modalImage, setModalImage] = useState<string | null>(null);

  return (
    <>
      <section
        id="certificates"
        className="w-full px-6"
        style={{ background: "#0A0A0A", padding: "120px 0" }}
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#D97706]">
              CREDENTIALS
            </p>
            <h2 className="mt-2 text-[clamp(32px,5vw,64px)] font-bold tracking-[-0.02em] text-white">
              Certificates
            </h2>
            <p className="mt-3 text-[15px] text-[#A3A3A3] max-w-[500px]">
              Official certificates and skill badges from Google Cloud and
              competitive hackathons.
            </p>
          </motion.div>

          {/* Certificate Gallery */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {certificates.map((cert, i) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="group cursor-pointer"
                onClick={() => setModalImage(cert.image)}
              >
                <div
                  className="rounded-lg overflow-hidden transition-all duration-300 border border-[#262626] hover:border-[#404040]"
                  style={{
                    boxShadow: "0 4px 24px rgba(0,0,0,0.2)",
                  }}
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    style={{ maxHeight: "400px" }}
                  />
                </div>
                <div className="mt-3">
                  <h4 className="text-[16px] font-semibold text-white">
                    {cert.title}
                  </h4>
                  <p className="text-[13px] text-[#737373]">{cert.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Google Skill Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-16"
          >
            <h4 className="text-[16px] font-semibold text-white mb-6">
              Google Cloud Skill Badges
            </h4>
            <div className="flex flex-wrap gap-3">
              {skillBadges.map((badge, i) => (
                <motion.div
                  key={badge}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.08 }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#262626] hover:border-[#404040] transition-colors duration-200"
                  style={{ background: "#141414" }}
                >
                  <div
                    className="w-8 h-8 rounded flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(59, 130, 246, 0.15)" }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12 2L2 7L12 12L22 7L12 2Z"
                        stroke="#3B82F6"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M2 17L12 22L22 17"
                        stroke="#3B82F6"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M2 12L12 17L22 12"
                        stroke="#3B82F6"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span className="font-mono text-[11px] text-[#A3A3A3]">
                    {badge}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {modalImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.9)" }}
            onClick={() => setModalImage(null)}
          >
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={modalImage}
              alt="Certificate"
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => setModalImage(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-[rgba(255,255,255,0.1)] flex items-center justify-center text-white hover:bg-[rgba(255,255,255,0.2)] transition-colors"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
