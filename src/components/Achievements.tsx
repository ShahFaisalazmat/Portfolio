import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const achievements = [
  {
    id: 1,
    title: "AI Seekho 2026 — Google Antigravity Hackathon",
    issuer: "Google for Developers",
    date: "2026",
    description:
      "Participated in the AI Seekho 2026 Google Antigravity National Hackathon. Explored vibe coding and AI orchestration while building alongside the next generation of Pakistani builders.",
    image: "/achievements/ai-seekho.png",
    url: "",
    color: "#00F0FF",
  },
  {
    id: 2,
    title: "Startup Strategies & Entrepreneurship",
    issuer: "DigiSkills · Virtual University · Ignite",
    date: "Dec 2025 - Mar 2026",
    description:
      "Completed the DigiSkills Training Program (DSTP 3.0, Batch 02) course on Startup Strategies and Entrepreneurship. Covered startup thinking, product ideation, and founder mindset.",
    image: "/achievements/digiskills-startup.png",
    url: "",
    color: "#B200FF",
  },
  {
    id: 3,
    title: "Blockchain & Web3 Bootcamp",
    issuer: "Three-Day Virtual Bootcamp",
    date: "2025",
    description:
      "Attended the three-day virtual bootcamp on Introduction to Blockchain and Web3. Covered distributed ledgers, smart contracts, and decentralized application fundamentals.",
    image: "/achievements/blockchain-web3.png",
    url: "",
    color: "#00F0FF",
  },
  {
    id: 4,
    title: "Microsoft Certified: Azure AI Fundamentals",
    issuer: "Microsoft",
    date: "Jun 2026",
    description:
      "Industry-recognized certification covering Azure AI workloads and machine learning fundamentals on the Microsoft Cloud.",
    image: "/achievements/microsoft-azure-ai.png",
    url: "https://learn.microsoft.com/api/credentials/share/en-gb/shahfaisal-2413/1987979C139F4B65?sharingId=E0FAB1FA96A4AF45",
    credentialId: "1987979C139F4B65",
    color: "#B200FF",
  },
  {
    id: 5,
    title: "Advanced AI Bootcamp — Grade A*",
    issuer: "GIKI × SkyLabs × Ashar Aziz Foundation",
    date: "Aug 2026",
    description:
      "8-week intensive covering Machine Learning, Deep Learning, CNNs, Transformers, and RAG systems. Completed with Grade A* on the final assessment.",
    image: "/achievements/giki-ai-bootcamp.png",
    url: "",
    color: "#00F0FF",
  },
  {
    id: 6,
    title: "Machine Learning Internship",
    issuer: "FlyRank AI",
    date: "Sep 2026",
    description:
      "Completed 17 practical assignments across data wrangling, embeddings and clustering, intent modeling, and insight-to-action. Final capstone reviewed and accepted by the lead mentor.",
    image: "/achievements/flyrank-ml.png",
    url: "",
    credentialId: "FR-D11-8F182-1EFC6",
    color: "#B200FF",
  },
  {
    id: 7,
    title: "AI Fluency Internship",
    issuer: "FlyRank AI",
    date: "Sep 2026",
    description:
      "Completed 12 assignments and a capstone on General AI Fluency. Awarded alongside a formal Letter of Recommendation for technical competency and professionalism.",
    image: "/achievements/flyrank-ai-fluency.png",
    url: "",
    color: "#00F0FF",
  },
  {
    id: 8,
    title: "Supervised Machine Learning",
    issuer: "DeepLearning.AI × Stanford Online",
    date: "Jul 2026",
    description:
      "Completed Andrew Ng's Supervised Machine Learning: Regression and Classification course. Covers linear/logistic regression, gradient descent, and regularization.",
    image: "/achievements/coursera-supervised-ml.png",
    url: "https://coursera.org/verify/IVX964S636FX",
    credentialId: "IVX964S636FX",
    color: "#B200FF",
  },
  {
    id: 9,
    title: "AI / ML / Deep Learning — A+",
    issuer: "NAVTTC · Government of Pakistan",
    date: "Jun 2026",
    description:
      "Prime Minister's Youth Skills Development Program certification in Artificial Intelligence covering Machine Learning and Deep Learning. Completed with A+ grade.",
    image: "/achievements/navttc-ai.png",
    url: "",
    credentialId: "0165124",
    color: "#00F0FF",
  },
  {
    id: 10,
    title: "Prompt & Context Engineering — Level 1",
    issuer: "PIAIC · Panaversity",
    date: "Jan 2026",
    description:
      "Presidential Initiative for Artificial Intelligence & Computing certification on Prompt and Context Engineering for effective AI communication.",
    image: "/achievements/piaic-prompt-eng.png",
    url: "",
    credentialId: "2026050259640",
    color: "#B200FF",
  },
  {
    id: 11,
    title: "Modern AI Python — Level 1",
    issuer: "PIAIC · Panaversity",
    date: "Jan 2026",
    description:
      "Presidential Initiative certification covering Python programming fundamentals for modern AI development workflows.",
    image: "/achievements/piaic-modern-ai-python.png",
    url: "",
    credentialId: "2026020259640",
    color: "#00F0FF",
  },
  {
    id: 12,
    title: "CS107: C++ Programming",
    issuer: "Saylor Academy",
    date: "Apr 2025",
    description:
      "Completed 40-hour C++ Programming course with a 77.50% grade. Covers OOP, memory management, and modern C++ fundamentals.",
    image: "/achievements/saylor-cpp.png",
    url: "",
    credentialId: "2799048961SF",
    color: "#B200FF",
  },
  {
    id: 13,
    title: "Kaggle Community Member",
    issuer: "Kaggle",
    date: "Nov 2025",
    description:
      "Active member of the Kaggle community, engaging with datasets, notebooks, and machine learning competitions.",
    image: "/achievements/kaggle-member.png",
    url: "",
    color: "#00F0FF",
  },
  {
    id: 14,
    title: "Effective Leadership",
    issuer: "HP LIFE",
    date: "Aug 2024",
    description:
      "HP Foundation course covering leadership strategies, ethics, and team impact. Applied across university societies and community projects.",
    image: "/achievements/hp-leadership.png",
    url: "",
    credentialId: "0b2bd67d-c7d4-4bbd-83f6-9baa4e03dc66",
    color: "#B200FF",
  },
  {
    id: 15,
    title: "GDG on Campus FAST Islamabad",
    issuer: "Google Developer Groups",
    date: "2024 - 2025",
    description:
      "Certificate of Appreciation for impactful contributions as Marketing Officer during the 2024-2025 tenure.",
    image: "/achievements/gdg-appreciation.png",
    url: "",
    color: "#00F0FF",
  },
];

export default function Achievements() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".achievement-card").forEach((card, index: number) => {
        gsap.from(card as HTMLElement, {
          opacity: 0,
          y: 50,
          scale: 0.9,
          duration: 0.5,
          delay: index * 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card as HTMLElement,
            start: "top 85%",
            once: true,
          },
        });
      });
    }, containerRef);

    return () => ctx?.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="achievements"
      className="relative w-full bg-transparent overflow-hidden z-10 py-20 md:py-32"
    >
      <div className="px-4 sm:px-6 md:px-12 lg:px-24 mb-16 md:mb-20">
        <span className="text-[#B200FF] font-mono text-sm tracking-widest mb-4 block uppercase">
          // Achievements & Certifications
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-[#00F0FF] to-[#B200FF] tracking-tight mb-4">
          Recognition & Growth
        </h2>
        <p className="text-white/60 font-light max-w-2xl">
          Certifications and achievements that showcase my commitment to
          continuous learning across AI, ML, and software engineering.
        </p>
      </div>

      <div className="px-4 sm:px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 min-[1200px]:grid-cols-3! gap-4 sm:gap-6 md:gap-8">
          {achievements.map((achievement) => {
            const isClickable = achievement.url && achievement.url !== "";
            const Component = isClickable ? "a" : "div";
            const componentProps = isClickable
              ? {
                  href: achievement.url,
                  target: "_blank",
                  rel: "noopener noreferrer",
                }
              : {};

            return (
              <Component
                key={achievement.id}
                {...componentProps}
                className="achievement-card group relative rounded-2xl border border-white/20 bg-black/40 backdrop-blur-xl overflow-hidden hover:border-white/50 transition-all duration-300 cursor-pointer hover:shadow-xl h-full flex flex-col"
                style={{
                  boxShadow: `0 0 40px ${achievement.color}15, inset 0 0 20px ${achievement.color}10`,
                }}
              >
                {/* Image Container */}
                <div className="relative w-full h-32 sm:h-36 md:h-40 overflow-hidden bg-linear-to-b from-black/50 to-black/80 shrink-0">
                  <img
                    src={achievement.image}
                    alt={achievement.title}
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-110 transform"
                  />
                  <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-black/80" />

                  {/* Date Badge */}
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-white/20">
                    <p
                      className="text-xs font-mono uppercase tracking-wider"
                      style={{ color: achievement.color }}
                    >
                      {achievement.date}
                    </p>
                  </div>
                </div>

                {/* Content Container */}
                <div className="p-4 sm:p-5 md:p-6 relative z-10 flex flex-col grow">
                  <div className="absolute inset-0 bg-linear-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <div className="relative z-10 flex flex-col grow">
                    <h3 className="text-lg sm:text-lg md:text-xl font-black text-white tracking-tight mb-2">
                      {achievement.title}
                    </h3>

                    <p className="text-sm text-white/70 font-mono mb-3">
                      {achievement.issuer}
                    </p>

                    <p className="text-sm text-white/60 leading-relaxed mb-4 line-clamp-3 grow">
                      {achievement.description}
                    </p>

                    {achievement.credentialId && (
                      <p className="text-xs text-white/50 font-mono mb-4 break-all">
                        ID: {achievement.credentialId}
                      </p>
                    )}

                    {achievement.url && achievement.url !== "" && (
                      <div className="flex items-center gap-2 text-sm font-mono uppercase tracking-wider mt-auto">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: achievement.color }}
                        />
                        <span className="text-white/80 group-hover:text-white transition-colors">
                          View Credential
                        </span>
                        <span className="text-white/50 group-hover:text-white/80 transition-colors">
                          →
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Border Glow on Hover */}
                <div
                  className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(135deg, ${achievement.color}20, transparent)`,
                  }}
                />
              </Component>
            );
          })}
        </div>
      </div>

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00F0FF]/10 rounded-full blur-3xl pointer-events-none opacity-20" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#B200FF]/10 rounded-full blur-3xl pointer-events-none opacity-20" />
    </section>
  );
}