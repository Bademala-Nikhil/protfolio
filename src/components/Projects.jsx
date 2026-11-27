
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  Code2,
  Mic,
  Bot,
  Sparkles,
  ArrowUpRight,
  AudioLines,
  BrainCircuit,
} from "lucide-react";

import { projects } from "../data/portfolio";

// ==========================================
// ANIMATED BACKGROUND
// ==========================================

function ProjectsBackground({ reducedMotion }) {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

      {/* Purple ambient glow */}
      <motion.div
        animate={
          reducedMotion
            ? {}
            : {
                x: [0, 100, 0],
                y: [0, -60, 0],
                scale: [1, 1.2, 1],
              }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute -left-40 top-[5%]
          h-72 w-72 rounded-full
          bg-violet-600/15 blur-[110px]
          sm:h-[450px] sm:w-[450px]
          2xl:h-[650px] 2xl:w-[650px]
        "
      />

      {/* Blue ambient glow */}
      <motion.div
        animate={
          reducedMotion
            ? {}
            : {
                x: [0, -90, 0],
                y: [0, 80, 0],
                scale: [1, 1.15, 1],
              }
        }
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute -right-40 bottom-0
          h-80 w-80 rounded-full
          bg-indigo-500/15 blur-[120px]
          sm:h-[480px] sm:w-[480px]
          2xl:h-[700px] 2xl:w-[700px]
        "
      />

      {/* Center glow */}
      <div className="
        absolute left-1/2 top-1/2
        h-[350px] w-[350px]
        -translate-x-1/2 -translate-y-1/2
        rounded-full bg-purple-500/[0.06]
        blur-[130px]
        sm:h-[600px] sm:w-[600px]
        2xl:h-[900px] 2xl:w-[900px]
      " />

      {/* Floating particles */}
      {!reducedMotion && (
        <>
          {[12, 35, 58, 78, 90].map((position, index) => (
            <motion.div
              key={position}
              animate={{
                y: [0, index % 2 === 0 ? -35 : 35, 0],
                opacity: [0.15, 0.8, 0.15],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 5 + index * 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute h-2 w-2 rounded-full
                bg-violet-300 blur-[2px]
              "
              style={{
                left: `${position}%`,
                top: `${15 + (index % 3) * 25}%`,
              }}
            />
          ))}

          {/* Sound wave rings */}
          <motion.div
            animate={{
              scale: [0.8, 1.4, 0.8],
              opacity: [0.08, 0.25, 0.08],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute left-[8%] top-[35%]
              h-44 w-44 rounded-full
              border border-violet-400/20
              sm:h-72 sm:w-72
              2xl:h-[400px] 2xl:w-[400px]
            "
          />

          <motion.div
            animate={{
              scale: [1.2, 0.8, 1.2],
              opacity: [0.05, 0.2, 0.05],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute bottom-[15%] right-[8%]
              h-52 w-52 rounded-full
              border border-indigo-400/20
              sm:h-80 sm:w-80
              2xl:h-[450px] 2xl:w-[450px]
            "
          />

          {/* Neural network lines */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 65,
              repeat: Infinity,
              ease: "linear",
            }}
            className="
              absolute right-[15%] top-[15%]
              h-48 w-48 rounded-full
              border border-purple-400/[0.08]
              sm:h-80 sm:w-80
              2xl:h-[500px] 2xl:w-[500px]
            "
          />
        </>
      )}

      {/* Technology grid */}
      <div className="
        absolute inset-0 opacity-30
        bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)]
        bg-[size:45px_45px]
        sm:bg-[size:65px_65px]
        2xl:bg-[size:90px_90px]
      " />

      {/* Bottom fade */}
      <div className="
        absolute inset-x-0 bottom-0
        h-40 bg-gradient-to-t
        from-[#080711]/60 to-transparent
      " />
    </div>
  );
}

// ==========================================
// PROJECT VISUAL
// ==========================================

function ProjectVisual({ index, reducedMotion }) {
  if (index === 0) {
    return (
      <div className="
        relative flex h-36 items-center
        justify-center overflow-hidden
        rounded-2xl border border-violet-400/10
        bg-violet-500/[0.04]
        sm:h-44 lg:h-48
        2xl:h-56
      ">
        {/* Speech recognition visual */}
        <div className="absolute inset-0 flex items-center justify-center gap-1.5 sm:gap-2">
          {Array.from({ length: 35 }).map((_, i) => (
            <motion.div
              key={i}
              animate={
                reducedMotion
                  ? {}
                  : {
                      height: [
                        `${12 + (i % 4) * 5}%`,
                        `${25 + ((i * 7) % 70)}%`,
                        `${12 + (i % 4) * 5}%`,
                      ],
                    }
              }
              transition={{
                duration: 0.8 + (i % 7) * 0.15,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.025,
              }}
              className="
                w-1 rounded-full
                bg-gradient-to-t
                from-violet-600 via-fuchsia-400
                to-violet-200
                sm:w-1.5
              "
              style={{
                height: `${15 + ((i * 11) % 60)}%`,
              }}
            />
          ))}
        </div>

        {/* Center microphone */}
        <motion.div
          animate={
            reducedMotion
              ? {}
              : {
                  scale: [1, 1.08, 1],
                  boxShadow: [
                    "0 0 15px rgba(168,85,247,0.15)",
                    "0 0 40px rgba(168,85,247,0.4)",
                    "0 0 15px rgba(168,85,247,0.15)",
                  ],
                }
          }
          transition={{
            duration: 2.5,
            repeat: Infinity,
          }}
          className="
            relative z-10 flex h-16 w-16
            items-center justify-center
            rounded-2xl border border-violet-300/30
            bg-[#171126]/90 text-violet-300
            sm:h-20 sm:w-20
          "
        >
          <Mic size={32} />
        </motion.div>

        <div className="
          absolute bottom-3 left-4
          flex items-center gap-2
          font-mono text-[9px]
          uppercase tracking-[0.2em]
          text-violet-300/50
          sm:text-[10px]
        ">
          <AudioLines size={13} />
          Speech Signal Analysis
        </div>
      </div>
    );
  }

  return (
    <div className="
      relative flex h-36 items-center
      justify-center overflow-hidden
      rounded-2xl border border-indigo-400/10
      bg-indigo-500/[0.04]
      sm:h-44 lg:h-48
      2xl:h-56
    ">
      {/* AI orbit rings */}
      <motion.div
        animate={reducedMotion ? {} : { rotate: 360 }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          absolute h-32 w-32 rounded-full
          border border-indigo-400/25
          sm:h-40 sm:w-40
        "
      />

      <motion.div
        animate={reducedMotion ? {} : { rotate: -360 }}
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          absolute h-24 w-24 rounded-full
          border border-purple-400/30
          sm:h-32 sm:w-32
        "
      />

      {/* Orbiting particles */}
      {!reducedMotion && (
        <>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "linear",
            }}
            className="
              absolute h-36 w-36
              sm:h-48 sm:w-48
            "
          >
            <div className="
              absolute right-2 top-1/2
              h-2.5 w-2.5 rounded-full
              bg-indigo-300
              shadow-[0_0_15px_rgba(129,140,248,0.8)]
            " />
          </motion.div>

          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
            className="
              absolute h-28 w-28
              sm:h-40 sm:w-40
            "
          >
            <div className="
              absolute left-1/2 top-0
              h-2 w-2 rounded-full
              bg-purple-300
              shadow-[0_0_15px_rgba(192,132,252,0.8)]
            " />
          </motion.div>
        </>
      )}

      {/* Assistant icon */}
      <motion.div
        animate={
          reducedMotion
            ? {}
            : {
                y: [0, -7, 0],
              }
        }
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          relative z-10 flex h-16 w-16
          items-center justify-center
          rounded-2xl border border-indigo-300/25
          bg-[#111329]/90 text-indigo-300
          shadow-[0_0_35px_rgba(99,102,241,0.2)]
          sm:h-20 sm:w-20
        "
      >
        <Bot size={35} />
      </motion.div>

      <div className="
        absolute bottom-3 left-4
        flex items-center gap-2
        font-mono text-[9px]
        uppercase tracking-[0.2em]
        text-indigo-300/50
        sm:text-[10px]
      ">
        <BrainCircuit size={13} />
        Intelligent Voice Assistant
      </div>
    </div>
  );
}

// ==========================================
// PROJECT CARD
// ==========================================

function TiltCard({ project, index, reducedMotion }) {
  const cardRef = useRef(null);

  const [tilt, setTilt] = useState({
    x: 0,
    y: 0,
  });

  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (reducedMotion || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      x: y * 7,
      y: -x * 7,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  };

  const ProjectIcon = index === 0 ? Mic : Bot;

  return (
    <motion.article
      initial={{
        opacity: 0,
        x: reducedMotion ? 0 : index === 0 ? -100 : 100,
        y: reducedMotion ? 0 : 35,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.9,
        delay: reducedMotion ? 0 : 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={reducedMotion ? {} : { y: -8 }}
      className="h-full min-w-0"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        className="
          group relative isolate h-full
          min-w-0 overflow-hidden
          rounded-2xl sm:rounded-3xl
          border border-violet-400/15
          bg-[#100e1b]/85
          p-4 sm:p-6 lg:p-7
          2xl:p-10
          backdrop-blur-2xl
          transition-colors duration-500
          hover:border-violet-400/40
          hover:shadow-[0_20px_80px_rgba(139,92,246,0.15)]
        "
        style={{
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: "transform 250ms ease, box-shadow 400ms ease",
          boxShadow: hovered
            ? `0 25px 65px rgba(0,0,0,0.4), 0 0 35px ${project.accent}20`
            : "none",
        }}
      >
        {/* Gradient background */}
        <div
          className={`
            pointer-events-none absolute inset-0 -z-10
            bg-gradient-to-br ${project.color}
            opacity-70 transition-opacity duration-500
            group-hover:opacity-100
          `}
        />

        {/* Corner glow */}
        <motion.div
          animate={
            reducedMotion
              ? {}
              : {
                  x: [0, 20, 0],
                  y: [0, -15, 0],
                }
          }
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            pointer-events-none absolute
            -right-20 -top-20
            h-48 w-48 rounded-full
            blur-[90px]
          "
          style={{
            background: `${project.accent}25`,
          }}
        />

        {/* Card content */}
        <div className="
          relative z-10 flex h-full
          min-w-0 flex-col gap-5
          sm:gap-6
          2xl:gap-8
        ">

          {/* Top header */}
          <div className="
            flex items-center justify-between
            gap-3
          ">
            <div className="
              flex h-11 w-11 shrink-0
              items-center justify-center
              rounded-xl border
              border-violet-300/20
              bg-violet-500/10
              text-violet-300
              sm:h-14 sm:w-14
              sm:rounded-2xl
              2xl:h-16 2xl:w-16
            ">
              <ProjectIcon size={25} />
            </div>

            <div className="
              flex flex-wrap items-center
              justify-end gap-2
            ">
              <span className="
                rounded-full border
                border-violet-400/20
                bg-violet-500/10
                px-3 py-1
                font-mono text-[9px]
                uppercase tracking-wider
                text-violet-200/70
                sm:text-[10px]
              ">
                {project.type}
              </span>

              <span className="
                font-mono text-[10px]
                text-white/35 sm:text-xs
              ">
                {project.year}
              </span>
            </div>
          </div>

          {/* Project visual */}
          <ProjectVisual
            index={index}
            reducedMotion={reducedMotion}
          />

          {/* Project title */}
          <div>
            <div className="
              mb-2 flex items-center gap-2
              text-[9px] font-semibold
              uppercase tracking-[0.25em]
              text-violet-300/60
            ">
              <Sparkles size={12} />
              Featured Project 0{index + 1}
            </div>

            <h3 className="
              break-words text-xl font-semibold
              leading-snug tracking-tight
              text-white
              sm:text-2xl lg:text-3xl
              2xl:text-4xl
            ">
              {project.name}
            </h3>
          </div>

          {/* Description */}
          <p className="
            flex-1 text-[13px]
            font-light leading-7
            text-white/55
            sm:text-sm sm:leading-8
            lg:text-[15px]
            2xl:text-base 2xl:leading-9
          ">
            {project.description}
          </p>

          {/* Technologies */}
          <div>
            <div className="
              mb-3 flex items-center gap-2
              text-[10px] font-semibold
              uppercase tracking-[0.2em]
              text-white/40
            ">
              <Code2 size={14} />
              Technologies Used
            </div>

            <div className="
              flex flex-wrap gap-2
              sm:gap-2.5
            ">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="
                    rounded-full
                    border border-violet-400/15
                    bg-violet-500/[0.08]
                    px-3 py-1.5
                    font-mono text-[10px]
                    text-violet-200/80
                    transition-all duration-300
                    hover:border-fuchsia-400/40
                    hover:bg-fuchsia-500/10
                    hover:text-white
                    sm:text-xs
                    2xl:px-4 2xl:py-2
                    2xl:text-sm
                  "
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom accent */}
          <div className="
            mt-auto flex items-center
            justify-between gap-3
            border-t border-white/[0.07]
            pt-4 sm:pt-5
          ">
            <div className="
              flex items-center gap-2
              text-[10px] uppercase
              tracking-[0.18em]
              text-white/35
            ">
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  background: project.accent,
                  boxShadow: `0 0 12px ${project.accent}`,
                }}
              />
              Project Overview
            </div>

            <ArrowUpRight
              size={19}
              className="
                text-violet-300/60
                transition-all duration-300
                group-hover:-translate-y-1
                group-hover:translate-x-1
                group-hover:text-violet-200
              "
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

// ==========================================
// MAIN PROJECTS SECTION
// ==========================================

export default function Projects() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="
        relative isolate w-full overflow-hidden
        bg-dark-bg2
        py-16 sm:py-20
        lg:py-24 2xl:py-32
        min-[2560px]:py-36
      "
    >
      {/* Animated background */}
      <ProjectsBackground reducedMotion={reducedMotion} />

      {/* SAME CONTAINER AS ABOUT / SKILLS / EXPERIENCE */}
      <div
        className="
          relative z-10 mx-auto w-full
          max-w-[2200px]
          px-4
          sm:px-6
          lg:px-10
          2xl:px-14
          min-[2560px]:px-0
        "
      >
        {/* Section heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: 35,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          className="
            mb-9 sm:mb-12
            lg:mb-16 2xl:mb-20
          "
        >
          <p className="
            mb-4 flex items-center gap-3
            font-mono text-[10px]
            uppercase tracking-[0.28em]
            text-violet-300/80
            sm:text-xs sm:tracking-[0.35em]
          ">
            <span className="
              h-px w-7 bg-violet-400
              sm:w-10
            " />
            04 — Projects
          </p>

          <h2 className="
            max-w-5xl
            text-[clamp(2.5rem,6vw,5.5rem)]
            font-light leading-[1.08]
            tracking-tight text-white
            2xl:text-[6.5rem]
            min-[2560px]:text-[7.5rem]
          ">
            Things I've{" "}
            <span className="
              bg-gradient-to-r
              from-violet-300
              via-fuchsia-300
              to-indigo-300
              bg-clip-text italic
              text-transparent
            ">
              Built.
            </span>
          </h2>

          <p className="
            mt-5 max-w-3xl
            text-[13px] leading-7
            text-white/50
            sm:mt-6 sm:text-base sm:leading-8
            2xl:max-w-5xl 2xl:text-lg
          ">
            A collection of projects showcasing my experience
            in Python programming, speech processing,
            automation, and intelligent application development.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="
          grid w-full min-w-0
          grid-cols-1
          gap-5
          md:grid-cols-2
          lg:gap-7
          2xl:gap-10
        ">
          {projects.slice(0, 2).map((project, index) => (
            <TiltCard
              key={project.id}
              project={project}
              index={index}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>

        {/* Bottom section note */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            delay: 0.2,
          }}
          className="
            mt-9 flex items-center gap-2
            text-[10px] text-white/35
            sm:mt-12 sm:text-xs
            2xl:mt-16
          "
        >
          <Sparkles
            size={15}
            className="shrink-0 text-violet-300/70"
          />
          Building practical solutions through code and creativity.
        </motion.div>
      </div>
    </section>
  );
}
