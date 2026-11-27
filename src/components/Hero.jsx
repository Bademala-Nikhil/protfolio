
import {
  useReducedMotion,
  motion,
} from "framer-motion";

import {
  ArrowDown,
  ArrowRight,
  Download,
  Mail,
  Github,
  Linkedin,
  Code2,
} from "lucide-react";

import { useTypewriter } from "../hooks/useTypewriter";

// ==========================================
// DESIGNATIONS - FRESHER / ENTRY LEVEL
// ==========================================

const roles = [
  "Entry-Level Software Developer",
  "Frontend Developer",
  "React.js Developer",
  "Python FastAPI Developer",
  "Full Stack Developer",
];

// ==========================================
// TECHNOLOGIES
// ==========================================

const technologies = [
  "React.js",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Python",
  "FastAPI",
  "REST APIs",
  "MySQL",
];

// ==========================================
// SOCIAL LINKS
// ==========================================

const socialLinks = {
  github: "https://github.com/repos",
  linkedin:
    "https://www.linkedin.com/in/bademala-nikhil-852162279",
};

const backgroundParticles = [
  { x: "8%", y: "18%", size: 3, delay: 0 },
  { x: "18%", y: "72%", size: 2, delay: 1 },
  { x: "28%", y: "35%", size: 4, delay: 2 },
  { x: "38%", y: "85%", size: 2, delay: 0.5 },
  { x: "48%", y: "15%", size: 3, delay: 1.5 },
  { x: "58%", y: "65%", size: 2, delay: 2.5 },
  { x: "68%", y: "28%", size: 4, delay: 1 },
  { x: "78%", y: "78%", size: 3, delay: 2 },
  { x: "88%", y: "42%", size: 2, delay: 0.5 },
  { x: "95%", y: "15%", size: 3, delay: 1.8 },
  { x: "12%", y: "48%", size: 2, delay: 2.2 },
  { x: "35%", y: "55%", size: 3, delay: 1.2 },
  { x: "72%", y: "52%", size: 2, delay: 0.8 },
  { x: "85%", y: "88%", size: 4, delay: 1.7 },
  { x: "52%", y: "92%", size: 2, delay: 2.7 },
  { x: "5%", y: "90%", size: 3, delay: 1.4 },
];

// ==========================================
// ANIMATION VARIANTS
// ==========================================

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ==========================================
// HERO COMPONENT
// ==========================================

export default function Hero() {
  const typed = useTypewriter(roles, 65, 1800);
  const reduceMotion = useReducedMotion();

  const resumeLink = "/resume.pdf";

  return (
    <section
      id="hero"
      className="relative isolate min-h-screen w-full
        overflow-hidden flex items-center justify-center
        bg-[#08080d]
        px-2.5 sm:px-3 md:px-4 lg:px-5
        xl:px-6 2xl:px-8
        min-[3000px]:px-12
        pt-28 sm:pt-32 lg:pt-28
        pb-24"
    >

      {/* ==========================================
          ADVANCED ANIMATED BACKGROUND
      ========================================== */}

      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">

        {/* BASE BACKGROUND */}

        <div className="absolute inset-0 bg-[#08080d]" />

        {/* ANIMATED GRADIENT BACKGROUND */}

        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  backgroundPosition: [
                    "0% 50%",
                    "100% 50%",
                    "0% 50%",
                  ],
                }
          }
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "linear-gradient(125deg, #100d20 0%, #08080d 35%, #101027 65%, #08080d 100%)",
            backgroundSize: "300% 300%",
          }}
        />

        {!reduceMotion && (
          <>

            {/* FLOATING GLOW ORBS */}

            <motion.div
              animate={{
                x: [0, 100, -40, 0],
                y: [0, 80, -30, 0],
                scale: [1, 1.25, 0.9, 1],
                opacity: [0.12, 0.25, 0.15, 0.12],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -top-[15%] left-[5%]
                w-[clamp(250px,40vw,750px)]
                aspect-square rounded-full
                bg-violet-600/70 blur-[110px]"
            />

            <motion.div
              animate={{
                x: [0, -100, 50, 0],
                y: [0, -70, 40, 0],
                scale: [1, 0.85, 1.2, 1],
                opacity: [0.1, 0.22, 0.12, 0.1],
              }}
              transition={{
                duration: 24,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-[-20%] right-[-5%]
                w-[clamp(280px,38vw,700px)]
                aspect-square rounded-full
                bg-indigo-600/70 blur-[130px]"
            />

            <motion.div
              animate={{
                x: [0, 50, -30, 0],
                y: [0, -80, 30, 0],
                scale: [1, 1.3, 0.85, 1],
                opacity: [0.08, 0.18, 0.1, 0.08],
              }}
              transition={{
                duration: 17,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-[35%] right-[20%]
                w-[clamp(180px,22vw,400px)]
                aspect-square rounded-full
                bg-fuchsia-600/50 blur-[110px]"
            />

            <motion.div
              animate={{
                x: [0, 60, 0],
                y: [0, -50, 0],
                opacity: [0.04, 0.14, 0.04],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-[10%] right-[5%]
                w-[250px] h-[250px]
                rounded-full bg-cyan-500/30
                blur-[120px]"
            />

            {/* ROTATING GRADIENT RINGS */}

            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 55,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute top-[8%] right-[-12%]
                w-[clamp(280px,40vw,650px)]
                aspect-square rounded-full
                border border-violet-400/[0.12]
                shadow-[0_0_80px_rgba(139,92,246,0.04)]"
            >
              <div className="absolute top-[12%] left-[15%]
                w-3 h-3 rounded-full
                bg-violet-400 shadow-[0_0_20px_5px_rgba(167,139,250,0.5)]"
              />
            </motion.div>

            <motion.div
              animate={{
                rotate: -360,
              }}
              transition={{
                duration: 75,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute bottom-[-20%] left-[-15%]
                w-[clamp(300px,45vw,700px)]
                aspect-square rounded-full
                border border-fuchsia-400/[0.09]"
            >
              <div className="absolute top-[50%] right-0
                w-2 h-2 rounded-full
                bg-fuchsia-400
                shadow-[0_0_20px_5px_rgba(232,121,249,0.5)]"
              />
            </motion.div>

            {/* FLOATING PARTICLES */}

            {backgroundParticles.map((particle, index) => (
              <motion.span
                key={index}
                className="absolute rounded-full
                  bg-violet-300"
                style={{
                  left: particle.x,
                  top: particle.y,
                  width: particle.size,
                  height: particle.size,
                  boxShadow:
                    "0 0 12px 2px rgba(167,139,250,0.45)",
                }}
                animate={{
                  y: [0, -35, 15, 0],
                  x: [0, 12, -12, 0],
                  opacity: [0.15, 0.9, 0.35, 0.15],
                  scale: [0.7, 1.5, 0.8, 0.7],
                }}
                transition={{
                  duration: 5 + (index % 5) * 2,
                  delay: particle.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}

            {/* MOVING LIGHT BEAM */}

            <motion.div
              animate={{
                x: ["-100%", "200%"],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                repeatDelay: 5,
                ease: "easeInOut",
              }}
              className="absolute top-[30%] left-0
                w-[45%] h-[1px]
                bg-gradient-to-r
                from-transparent
                via-violet-300/40
                to-transparent
                rotate-[-25deg]
                blur-[1px]"
            />

            <motion.div
              animate={{
                x: ["100%", "-200%"],
                opacity: [0, 0.35, 0],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                repeatDelay: 4,
                ease: "easeInOut",
              }}
              className="absolute top-[70%] right-0
                w-[50%] h-[1px]
                bg-gradient-to-r
                from-transparent
                via-indigo-300/40
                to-transparent
                rotate-[20deg]
                blur-[1px]"
            />

          </>
        )}

        {/* ANIMATED GRID */}

        <div
          className="absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(167,139,250,0.6) 1px, transparent 1px),
              linear-gradient(90deg, rgba(167,139,250,0.6) 1px, transparent 1px)
            `,
            backgroundSize:
              "clamp(40px, 5vw, 85px) clamp(40px, 5vw, 85px)",
            maskImage:
              "linear-gradient(to bottom, black, transparent 90%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black, transparent 90%)",
          }}
        />

        {/* CENTER RADIAL LIGHT */}

        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 45%, transparent 0%, rgba(8,8,13,0.12) 55%, #08080d 100%)",
          }}
        />

        {/* BOTTOM FADE */}

        <div className="absolute inset-x-0 bottom-0
          h-40 bg-gradient-to-t
          from-[#08080d] to-transparent"
        />

      </div>

      {/* =====================================
          MAIN CONTENT
      ===================================== */}

      <motion.div
        variants={containerVariants}
        initial={reduceMotion ? false : "hidden"}
        animate="visible"
        className="relative z-10 mx-auto w-full
          max-w-[2200px]
          min-[3000px]:max-w-[2800px]
          flex flex-col items-center justify-center
          text-center"
      >

        {/* AVAILABILITY BADGE */}

        <motion.div
          variants={itemVariants}
          whileHover={
            reduceMotion
              ? {}
              : {
                  scale: 1.04,
                  borderColor: "rgba(167,139,250,0.6)",
                }
          }
          className="inline-flex items-center justify-center
            gap-3 px-4 sm:px-5 py-2.5 sm:py-3
            mb-8 sm:mb-10
            rounded-full
            border border-violet-400/25
            bg-violet-500/[0.07]
            backdrop-blur-xl"
        >

          <span className="relative flex w-2 h-2 shrink-0">
            <span
              className="absolute inset-0
                rounded-full bg-emerald-400
                animate-ping opacity-60"
            />
            <span
              className="relative w-2 h-2
                rounded-full bg-emerald-400"
            />
          </span>

          <span
            className="text-emerald-400
              text-[9px] sm:text-xs
              tracking-[0.15em] sm:tracking-[0.22em]
              uppercase font-bold"
          >
            Open to Entry-Level Opportunities
          </span>

        </motion.div>

        {/* GREETING */}

        <motion.p
          variants={itemVariants}
          className="text-violet-400 font-semibold
            tracking-[0.3em] uppercase
            text-xs sm:text-sm mb-4 sm:mb-5"
        >
          Hello, I'm
        </motion.p>

        {/* ANIMATED NAME */}

        <motion.h1
          variants={itemVariants}
          className="flex flex-wrap items-center
            justify-center gap-x-2 sm:gap-x-4 lg:gap-x-6
            text-[clamp(2.3rem,7.5vw,8rem)]
            leading-[1.12]
            tracking-[-0.055em]
            font-bold mb-7 sm:mb-8"
          style={{
            fontFamily: "'Inter', sans-serif",
          }}
        >

          <span className="text-white">
            Bademala
          </span>

          <motion.span
            animate={
              reduceMotion
                ? {}
                : {
                    backgroundPosition: [
                      "0% 50%",
                      "100% 50%",
                      "0% 50%",
                    ],
                  }
            }
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "linear",
            }}
            className="text-transparent
              bg-clip-text
              bg-gradient-to-r
              from-violet-400
              via-fuchsia-300
              to-indigo-400
              bg-[length:200%_auto]"
          >
            Nikhil
          </motion.span>

        </motion.h1>

        {/* ANIMATED DESIGNATION */}

        <motion.div
          variants={itemVariants}
          className="flex flex-col items-center
            justify-center
            w-full max-w-full
            min-h-[105px] sm:min-h-[120px]
            lg:min-h-[135px]
            mb-6 sm:mb-8"
        >

          <div
            className="flex items-center
              justify-center gap-2
              text-gray-400
              text-[10px] sm:text-xs md:text-sm
              uppercase tracking-[0.18em]
              sm:tracking-[0.25em] mb-4"
          >
            <Code2
              size={16}
              className="text-violet-400 shrink-0"
            />
            <span>Specializing in</span>
          </div>

          {/* TYPEWRITER */}

          <div
            className="w-full flex items-center
              justify-center px-2"
          >

            <div
              className="grid
                grid-cols-[auto_minmax(0,1fr)_auto]
                items-center justify-center
                gap-1.5 sm:gap-3
                w-fit max-w-full
                min-h-[55px] sm:min-h-[65px]"
            >

              <motion.span
                animate={
                  reduceMotion
                    ? {}
                    : {
                        opacity: [0.5, 1, 0.5],
                        x: [0, -3, 0],
                      }
                }
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="text-violet-400
                  font-bold
                  text-[clamp(0.85rem,2.5vw,2rem)]
                  select-none"
              >
                {"<"}
              </motion.span>

              <div
                className="min-w-0 flex
                  items-center justify-center
                  overflow-hidden"
              >
                <motion.h2
                  className="font-semibold
                    text-center whitespace-nowrap
                    text-[clamp(0.78rem,3.2vw,2.5rem)]
                    leading-tight
                    tracking-[-0.025em]
                    bg-gradient-to-r
                    from-violet-300
                    via-fuchsia-300
                    to-indigo-300
                    bg-clip-text text-transparent"
                >
                  {typed || "\u00A0"}
                </motion.h2>
              </div>

              <motion.span
                animate={
                  reduceMotion
                    ? {}
                    : {
                        opacity: [0.5, 1, 0.5],
                        x: [0, 3, 0],
                      }
                }
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 0.4,
                }}
                className="text-violet-400
                  font-bold
                  text-[clamp(0.85rem,2.5vw,2rem)]
                  select-none"
              >
                {"/>"}
              </motion.span>

            </div>
          </div>

          {/* ANIMATED UNDERLINE */}

          <motion.div
            animate={
              reduceMotion
                ? {}
                : {
                    scaleX: [0.4, 1, 0.4],
                    opacity: [0.5, 1, 0.5],
                  }
            }
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-10 h-[2px]
              bg-violet-400
              rounded-full mt-2"
          />

        </motion.div>

        {/* FRESHER DESCRIPTION */}

        <motion.p
          variants={itemVariants}
          className="w-full
            max-w-[900px]
            xl:max-w-[1200px]
            2xl:max-w-[1500px]
            min-[3000px]:max-w-[1800px]
            text-gray-400
            text-[13px] sm:text-[15px]
            md:text-base lg:text-lg xl:text-xl
            leading-[1.8] sm:leading-[1.9]
            font-normal px-1 sm:px-2
            mb-8 sm:mb-9"
        >

          Aspiring Software Developer passionate
          about building scalable and responsive
          web applications using{" "}

          <span className="text-white font-semibold">
            React.js
          </span>

          {" "}and modern frontend technologies,
          with backend development skills in{" "}

          <span className="text-white font-semibold">
            Python, FastAPI
          </span>

          {" "}and REST API integration.

          <span className="text-gray-300">
            {" "}Enthusiastic about learning new
            technologies, developing practical
            projects, writing clean code and
            solving real-world problems.
          </span>

        </motion.p>

        {/* TECHNOLOGY BADGES */}

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center
            justify-center
            gap-2 sm:gap-2.5 md:gap-3
            max-w-[1300px]
            2xl:max-w-[1700px]
            min-[3000px]:max-w-[2000px]
            mb-9 sm:mb-10 px-1 sm:px-2"
        >

          {technologies.map((tech, index) => (

            <motion.span
              key={tech}
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      scale: 0.75,
                      y: 20,
                    }
              }
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              transition={{
                delay: reduceMotion
                  ? 0
                  : 0.8 + index * 0.07,
                duration: 0.5,
                ease: "easeOut",
              }}
              whileHover={
                reduceMotion
                  ? {}
                  : {
                      y: -6,
                      scale: 1.06,
                      borderColor: "rgba(167,139,250,0.7)",
                      backgroundColor: "rgba(139,92,246,0.15)",
                      boxShadow: "0 8px 25px rgba(139,92,246,0.15)",
                    }
              }
              className="px-3 sm:px-4
                py-2 sm:py-2.5
                rounded-lg
                border border-white/10
                bg-white/[0.035]
                text-gray-300
                text-[10px] sm:text-xs md:text-sm
                font-medium cursor-default
                transition-colors duration-300"
            >
              {tech}
            </motion.span>

          ))}

        </motion.div>

        {/* ACTION BUTTONS */}

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap
            items-center justify-center
            gap-3 sm:gap-4 lg:gap-5
            mb-10 sm:mb-11 w-full"
        >

          {/* VIEW PROJECTS */}

          <motion.a
            href="#projects"
            whileHover={
              reduceMotion
                ? {}
                : {
                    y: -5,
                    scale: 1.04,
                    boxShadow: "0 15px 40px rgba(124,58,237,0.35)",
                  }
            }
            whileTap={{ scale: 0.96 }}
            className="group flex items-center
              justify-center gap-3
              min-w-[155px] sm:min-w-[175px]
              px-5 sm:px-7
              py-3 sm:py-3.5
              rounded-xl
              bg-gradient-to-r
              from-violet-600 to-fuchsia-600
              hover:from-violet-500
              hover:to-fuchsia-500
              text-white text-xs sm:text-sm
              font-semibold
              transition-all duration-300"
          >
            View My Work

            <ArrowRight
              size={17}
              className="transition-transform
                duration-300
                group-hover:translate-x-1"
            />
          </motion.a>

          {/* DOWNLOAD RESUME */}

          <motion.a
            href={resumeLink}
            download="Nikhil-Bademala-Resume.pdf"
            whileHover={
              reduceMotion
                ? {}
                : {
                    y: -5,
                    scale: 1.04,
                  }
            }
            whileTap={{ scale: 0.96 }}
            className="group flex items-center
              justify-center gap-3
              min-w-[155px] sm:min-w-[175px]
              px-5 sm:px-7
              py-3 sm:py-3.5
              rounded-xl
              border border-violet-400/30
              bg-violet-500/[0.07]
              hover:bg-violet-500/15
              text-white text-xs sm:text-sm
              font-semibold
              transition-all duration-300"
          >
            <Download
              size={17}
              className="group-hover:translate-y-0.5
                transition-transform"
            />

            Download Resume
          </motion.a>

          {/* CONTACT */}

          <motion.a
            href="#contact"
            whileHover={
              reduceMotion
                ? {}
                : {
                    y: -5,
                    scale: 1.04,
                  }
            }
            whileTap={{ scale: 0.96 }}
            className="flex items-center
              justify-center gap-2
              min-w-[140px]
              px-5 sm:px-6
              py-3 sm:py-3.5
              rounded-xl
              border border-white/10
              bg-white/[0.035]
              hover:bg-white/10
              text-gray-300 hover:text-white
              text-xs sm:text-sm font-semibold
              transition-all duration-300"
          >
            <Mail size={17} />
            Contact Me
          </motion.a>

        </motion.div>

        {/* SOCIAL LINKS */}

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center
            justify-center gap-4 sm:gap-5"
        >

          <span
            className="text-gray-500
              text-[9px] sm:text-xs
              tracking-[0.15em] sm:tracking-[0.2em]
              font-semibold whitespace-nowrap"
          >
            CONNECT WITH ME
          </span>

          <div className="w-6 sm:w-12 h-px bg-white/15 shrink-0" />

          {/* GITHUB */}

          <motion.a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit GitHub"
            title="GitHub"
            whileHover={
              reduceMotion
                ? {}
                : {
                    y: -5,
                    scale: 1.15,
                    rotate: 5,
                  }
            }
            whileTap={{ scale: 0.95 }}
            className="text-gray-400
              hover:text-white
              transition-colors duration-300"
          >
            <Github size={20} />
          </motion.a>

          {/* LINKEDIN */}

          <motion.a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit LinkedIn"
            title="LinkedIn"
            whileHover={
              reduceMotion
                ? {}
                : {
                    y: -5,
                    scale: 1.15,
                    rotate: -5,
                  }
            }
            whileTap={{ scale: 0.95 }}
            className="text-gray-400
              hover:text-[#0A66C2]
              transition-colors duration-300"
          >
            <Linkedin size={20} />
          </motion.a>

        </motion.div>

      </motion.div>

      {/* SCROLL INDICATOR */}

      <motion.a
        href="#about"
        animate={
          reduceMotion
            ? {}
            : {
                y: [0, 8, 0],
              }
        }
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-5 sm:bottom-6
          left-1/2 -translate-x-1/2
          flex flex-col items-center gap-2
          text-gray-500 hover:text-violet-400
          transition-colors duration-300"
      >

        <span
          className="text-[9px] sm:text-[10px]
            uppercase tracking-[0.2em]"
        >
          Scroll to explore
        </span>

        <ArrowDown size={17} />

      </motion.a>

    </section>
  );
}
