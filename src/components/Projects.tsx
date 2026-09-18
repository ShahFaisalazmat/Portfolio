import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Badge from "./Badge";
import { FaBriefcase, FaMapMarkerAlt, FaClock } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    id: 1,
    position: "Machine Learning Engineering Intern",
    company: "FlyRank AI",
    type: "Internship",
    duration: "Jul 2026 - Sep 2026",
    durationShort: "3 mos",
    location: "Islamabad, Pakistan",
    locationType: "Remote",
    color: "#00F0FF",
  },
  {
    id: 2,
    position: "Project Lead — Civic & Community Engagement",
    company: "Alkhidmat Foundation Islamabad",
    type: "Internship",
    duration: "Feb 2026 - May 2026",
    durationShort: "4 mos",
    location: "Islamabad, Pakistan",
    locationType: "Hybrid",
    color: "#B200FF",
  },
  {
    id: 3,
    position: "Digital Eco Intern",
    company: "WWF - Pakistan",
    type: "Internship",
    duration: "Jul 2025 - Aug 2025",
    durationShort: "2 mos",
    location: "Remote",
    locationType: "Remote",
    color: "#00F0FF",
  },
  {
    id: 4,
    position: "Marketing Officer",
    company: "Google Developer Groups on Campus FAST Islamabad",
    type: "Volunteer",
    duration: "Oct 2024 - May 2025",
    durationShort: "8 mos",
    location: "Islamabad, Pakistan",
    locationType: "On-site",
    color: "#B200FF",
  },
  {
    id: 5,
    position: "Marketing Officer",
    company: "FAST Artificial Intelligence Society",
    type: "Volunteer",
    duration: "Sep 2024 - May 2025",
    durationShort: "9 mos",
    location: "Islamabad, Pakistan",
    locationType: "On-site",
    color: "#00F0FF",
  },
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".experience-card").forEach((card, index: number) => {
        gsap.from(card as HTMLElement, {
          opacity: 0,
          y: 40,
          duration: 0.4,
          delay: index * 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card as HTMLElement,
            start: "top 88%",
            once: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="experience"
      className="relative w-full bg-transparent overflow-hidden z-10 py-20 md:py-32"
    >
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#00F0FF]/10 rounded-full blur-3xl pointer-events-none opacity-20" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-[#B200FF]/10 rounded-full blur-3xl pointer-events-none opacity-20" />

      <div className="px-4 sm:px-6 md:px-12 lg:px-24">
        <div className="mb-16 md:mb-20">
          <Badge label="Work Experience" variant="primary" />
          <span className="text-[#B200FF] font-mono text-sm tracking-widest mb-4 block uppercase mt-4">
            // Internships & Volunteering
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-[#00F0FF] to-[#B200FF] tracking-tight mb-4">
            Professional Experience
          </h2>
          <p className="text-white/60 font-light max-w-2xl">
            Building real-world experience across AI research, community
            leadership, and social impact organizations.
          </p>
        </div>

        <div className="grid grid-cols-1 min-[1000px]:grid-cols-2 min-[1200px]:grid-cols-3 gap-4 sm:gap-6 md:gap-6 lg:gap-6 xl:gap-8">
          {experiences.map((exp) => (
            <motion.div
              key={exp.id}
              className="experience-card group relative rounded-2xl border border-white/20 bg-black/40 backdrop-blur-xl p-4 sm:p-5 md:p-6 hover:border-white/50 transition-all duration-300 overflow-hidden flex flex-col h-full"
              style={{
                boxShadow: `0 0 40px ${exp.color}15, inset 0 0 20px ${exp.color}10`,
              }}
              whileHover={{ y: -5 }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `linear-gradient(135deg, ${exp.color}20, transparent)`,
                }}
              />

              <div className="relative z-10 flex flex-col grow">
                <div className="flex flex-col gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <FaBriefcase className="text-[#00F0FF]" size={16} />
                      <h3 className="text-lg sm:text-xl md:text-2xl font-black text-white leading-tight">
                        {exp.position}
                      </h3>
                    </div>
                    <p className="text-lg text-white/80 font-semibold mb-1">
                      {exp.company}
                    </p>
                    <p className="text-sm text-white/60 font-mono mb-4">
                      {exp.type}
                    </p>
                  </div>

                  <div className="flex items-start">
                    <div className="text-left">
                      <p className="text-xs font-mono uppercase tracking-wider text-white/60 mb-1">
                        Duration
                      </p>
                      <p className="text-sm font-mono font-bold text-[#00F0FF]">
                        {exp.durationShort}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 mt-auto pt-6 border-t border-white/10">
                  <div className="flex items-center gap-3">
                    <FaClock size={14} className="text-white/40 shrink-0" />
                    <span className="text-sm text-white/60">
                      {exp.duration}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaMapMarkerAlt
                      size={14}
                      className="text-white/40 shrink-0"
                    />
                    <span className="text-sm text-white/60 line-clamp-1">
                      {exp.location}
                    </span>
                  </div>

                  <div className="inline-flex w-fit mt-2 px-3 py-1 rounded-full bg-[#00F0FF]/20 border border-[#00F0FF]/50">
                    <span className="text-xs font-mono text-[#00F0FF] uppercase tracking-wider">
                      {exp.locationType}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 md:mt-20 text-center"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light text-white/80 italic leading-relaxed mb-6">
            "Technology is most powerful when it serves those who need it most."
          </p>
          <p className="text-[#B200FF] font-light text-sm md:text-base tracking-wide">
            ~ Shah Faisal
          </p>
        </motion.div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-white/70 mb-6">
            Open to ML/AI internships and applied AI collaborations.
          </p>
          <motion.a
            href="mailto:shahfaisal.std@gmail.com"
            className="inline-block px-8 py-3 rounded-lg border border-[#00F0FF] text-[#00F0FF] font-mono text-sm uppercase tracking-wider hover:bg-[#00F0FF] hover:text-black transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get In Touch
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}