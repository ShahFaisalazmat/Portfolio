import { useEffect, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PointMaterial, Points } from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Multi-Agent AI Arena",
    role: "AI · Multi-Agent · Real-Time",
    desc: "Real-time competitive multi-agent simulation on a Pygame engine. Master Strategy Agent orchestrates 6 cooperative AI sub-agents using A*, BFS flood-fill, Minimax with alpha-beta pruning, and Google Vertex AI (Gemini 2.0) for LLM-driven tactics and explainable AI.",
    tech: ["Python", "Pygame", "A*", "Minimax", "Vertex AI"],
    year: "2026",
    color: "#00F0FF",
    image: "/projects/multi-agent-ai.png",
    github:
      "https://github.com/ShahFaisalazmat/Semester-06-AI-Project-Real-time-Multi-Agent-Competitive-AI-Simulation-Platform",
  },
  {
    title: "Chest X-Ray Pneumonia Classifier",
    role: "Deep Learning · Medical Imaging",
    desc: "Reproducible deep learning pipeline classifying pediatric chest X-rays (Normal vs Pneumonia). Custom lightweight CNN (0.26M params, 0.973 AUC-ROC) compared against frozen and fine-tuned VGG16 and ResNet50. Includes MD5 duplicate checks, stratified splitting, augmentation, hyperparameter search, and full error analysis.",
    tech: ["TensorFlow", "Keras", "Scikit-Learn", "NumPy", "Kaggle"],
    year: "2026",
    color: "#B200FF",
    image: "/projects/chest-xray.png",
    github:
      "https://github.com/ShahFaisalazmat/Deep-Learning-for-Medical-Image-Classification",
  },
  {
    title: "English–Urdu Neural Machine Translation",
    role: "NLP · Sequence-to-Sequence",
    desc: "Word-level English-to-Urdu NMT system using a classical Vanilla RNN encoder-decoder. Complete pipeline: bilingual data preprocessing, Unicode-aware normalization, word-level tokenization, vocabulary construction, masked training, greedy decoding, and quantitative/qualitative evaluation.",
    tech: ["Python", "TensorFlow", "Keras", "NumPy", "Pandas"],
    year: "2026",
    color: "#00F0FF",
    image: "/projects/english-urdu-nmt.png",
    github:
      "https://github.com/ShahFaisalazmat/English-Urdu-Neural-Machine-Translation",
  },
  {
    title: "Disaster Response MIS",
    role: "Full-Stack · Database Systems",
    desc: "Centralized Disaster Response Management Information System for coordinating incidents, rescue teams, resources, hospitals, and finance. Normalized relational DB (UNF → BCNF) across 30+ entities, RBAC, ACID-compliant transactions, approval workflows, audit logging, and analytical SQL reports.",
    tech: ["ASP.NET Core", "C#", "SQL Server", "Razor", "RBAC"],
    year: "2026",
    color: "#B200FF",
    image: "/projects/disaster-mis.png",
    github:
      "https://github.com/ShahFaisalazmat/Semester-06-DBMS-Disaster-MIS-Project",
  },
  {
    title: "Mattermost QA Framework",
    role: "Software Quality · CI/CD",
    desc: "Comprehensive Quality Engineering framework for Mattermost v9.5.0. Multi-layered white-box + black-box testing: unit, API integration, Cypress UI E2E, performance, and security. Full GitHub Actions CI/CD pipeline with Docker, PostgreSQL, and Redis. 56/56 tests passing, IEEE 829 compliant docs.",
    tech: ["Python", "Pytest", "Cypress", "Docker", "GitHub Actions"],
    year: "2025",
    color: "#00F0FF",
    image: "/projects/mattermost-qa.png",
    github:
      "https://github.com/ShahFaisalazmat/Semester-05-Software-Quality-Engineering-Project",
  },
  {
    title: "Intersection Traffic Simulation",
    role: "Operating Systems · Concurrency",
    desc: "Multi-process, multi-threaded simulation of two intersections (F10, F11). fork() with bidirectional pipes for IPC, pthreads for concurrent vehicles, POSIX semaphores with bounded parking queues, priority scheduling for emergency vehicles, collision detection via movement compatibility matrix, and an SFML real-time graphics layer. Valgrind-clean.",
    tech: ["C/C++", "pthread", "fork/pipes", "Semaphores", "SFML"],
    year: "2026",
    color: "#B200FF",
    image: "/projects/traffic-sim.png",
    github: "https://github.com/ShahFaisalazmat/Semester-06-OS_Project",
  },
  {
    title: "Zombie Apocalypse Survival Game",
    role: "Data Structures · C++",
    desc: "Console-based C++ survival game for CS2001. Player navigates a randomly generated zombie-infested city to reach the safe zone. Demonstrates Graph-based map, BFS shortest-path (automated mode), Queue-based zombie management, and custom singly-linked-list inventory. Includes health, scoring, and high-score persistence.",
    tech: ["C++", "Graph", "BFS", "Queue", "Linked List"],
    year: "2025",
    color: "#00F0FF",
    image: "/projects/zombie-game.png",
    github:
      "https://github.com/ShahFaisalazmat/Semester-04-Data-Structures-Project-Zombie-Apocalypse-Survival-Game",
  },
  {
    title: "Routing Protocols Simulation",
    role: "Computer Networks · OMNeT++",
    desc: "Comparative performance analysis of Static Routing, RIP, and OSPF using OMNeT++ and INET 4.5+. Evaluates convergence time and packet delivery under CBR and bursty traffic, with a mid-simulation link-failure scenario (t=60s–120s) to test failover resilience.",
    tech: ["OMNeT++", "INET", "C++", "NED", "XML"],
    year: "2026",
    color: "#B200FF",
    image: "/projects/routing-protocols.png",
    github:
      "https://github.com/ShahFaisalazmat/sem6-computer-networks-routing-project",
  },
  {
    title: "Brick Breaker — x86 Assembly",
    role: "Low-Level Systems",
    desc: "Console-based Brick Breaker game built from scratch in x86 Assembly using the Irvine32 library. Features three levels with increasing ball speed, paddle/ball mechanics, collision detection, scoring, lives, pause/restart, sound effects, and level progression — all at register and memory level.",
    tech: ["x86 Assembly", "MASM", "Irvine32", "WinMM"],
    year: "2024",
    color: "#00F0FF",
    image: "/projects/brick-breaker.png",
    github:
      "https://github.com/ShahFaisalazmat/Brick-Breaker-Game-x86-Assembly",
  },
  {
    title: "StudySprint",
    role: "Full-Stack · Hackathon",
    desc: "Virtual study events platform built for a Bolt.new hackathon. Enables collaborative study sprints, AI-powered exam prep, and virtual study sessions for students — designed and shipped under hackathon time constraints.",
    tech: ["React", "TypeScript", "Tailwind", "Vercel", "Bolt"],
    year: "2025",
    color: "#B200FF",
    image: "/projects/studysprint.png",
    github:
      "https://github.com/ShahFaisalazmat/StudySprint-BoltHackathon",
  },
];

function CentralSpine() {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 3000;
  const positionsRef = useRef<Float32Array | null>(null);

  if (!positionsRef.current) {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const y = (i / particleCount) * 80 - 40;
      const radius = 2.5;
      const angle = y * 0.6;
      const isOuter = i % 2 === 0;
      const currentRadius = isOuter ? radius : radius * 0.3;
      const currentAngle = isOuter ? angle : angle + Math.PI;

      // eslint-disable-next-line
      const noiseX = (Math.random() - 0.5) * 0.8;
      // eslint-disable-next-line
      const noiseY = (Math.random() - 0.5) * 0.8;
      // eslint-disable-next-line
      const noiseZ = (Math.random() - 0.5) * 0.8;

      pos[i * 3] = Math.cos(currentAngle) * currentRadius + noiseX;
      pos[i * 3 + 1] = y + noiseY;
      pos[i * 3 + 2] = Math.sin(currentAngle) * currentRadius + noiseZ;
    }
    positionsRef.current = pos;
  }

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <Points
      ref={pointsRef}
      positions={positionsRef.current}
      stride={3}
      frustumCulled={false}
    >
      <PointMaterial
        transparent
        color="#00F0FF"
        size={0.15}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".project-card").forEach((card, index: number) => {
        gsap.from(card as HTMLElement, {
          opacity: 0,
          y: 60,
          scale: 0.95,
          duration: 0.6,
          delay: (index % 3) * 0.1,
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
      id="projects"
      ref={containerRef}
      className="relative w-full bg-transparent overflow-hidden z-10 py-20 md:py-32"
    >
      {/* Subtle 3D particle spine background */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <Suspense fallback={null}>
            <CentralSpine />
          </Suspense>
        </Canvas>
      </div>

      <div className="relative z-10 px-4 sm:px-6 md:px-12 lg:px-24">
        {/* Header */}
        <div className="mb-12 sm:mb-16">
          <span className="text-[#00F0FF] font-mono text-xs sm:text-sm tracking-widest mb-3 block uppercase">
            // Selected Work
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-[#00F0FF] to-[#B200FF] tracking-tight mb-4">
            Projects
          </h2>
          <p className="text-white/60 font-light max-w-2xl text-sm sm:text-base">
            Real projects in AI, deep learning, systems, and full-stack
            engineering — click any card to view the source on GitHub.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 min-[1200px]:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card group relative rounded-2xl border border-white/20 bg-black/40 backdrop-blur-xl overflow-hidden hover:border-white/50 transition-all duration-300 hover:shadow-xl h-full flex flex-col"
              style={{
                boxShadow: `0 0 40px ${project.color}15, inset 0 0 20px ${project.color}10`,
              }}
            >
              {/* Thumbnail */}
              <div className="relative w-full h-40 sm:h-44 md:h-48 overflow-hidden bg-black/60 shrink-0">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-black/90 pointer-events-none" />

                {/* Year badge */}
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-white/20">
                  <p
                    className="text-xs font-mono uppercase tracking-wider"
                    style={{ color: project.color }}
                  >
                    {project.year}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6 flex flex-col grow relative z-10">
                <p className="text-[10px] sm:text-xs text-[#00F0FF] font-mono mb-2 tracking-[0.2em] uppercase">
                  {project.role}
                </p>
                <h3 className="text-lg sm:text-xl font-black text-white tracking-tight mb-3 leading-tight">
                  {project.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-4 grow line-clamp-3">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 border border-white/10 bg-white/5 rounded-full text-[10px] text-white/80 font-mono uppercase tracking-wider"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover gradient overlay */}
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(135deg, ${project.color}15, transparent)`,
                }}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}