
import { motion, useReducedMotion } from "framer-motion";

import {
  GraduationCap,
  Award,
  BookOpen,
  BookMarked,
  Pencil,
  Library,
  CalendarDays,
  Sparkles,
  School,
  ScrollText,
} from "lucide-react";

import { education, certifications } from "../data/portfolio";

// ==========================================
// ANIMATION VARIANTS
// ==========================================

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ==========================================
// EDUCATION BACKGROUND ANIMATION
// ==========================================

function EducationBackground({ reducedMotion }) {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

      {/* Purple ambient glow */}
      <motion.div
        animate={
          reducedMotion
            ? {}
            : {
                x: [0, 80, 0],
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
          h-64 w-64 rounded-full
          bg-violet-500/15 blur-[100px]
          sm:h-[420px] sm:w-[420px]
          2xl:h-[600px] 2xl:w-[600px]
        "
      />

      {/* Blue ambient glow */}
      <motion.div
        animate={
          reducedMotion
            ? {}
            : {
                x: [0, -90, 0],
                y: [0, 70, 0],
                scale: [1, 1.15, 1],
              }
        }
        transition={{
          duration: 21,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute -right-40 bottom-[5%]
          h-72 w-72 rounded-full
          bg-indigo-500/15 blur-[110px]
          sm:h-[460px] sm:w-[460px]
          2xl:h-[650px] 2xl:w-[650px]
        "
      />

      {/* Center academic glow */}
      <div
        className="
          absolute left-1/2 top-1/2
          h-[350px] w-[350px]
          -translate-x-1/2 -translate-y-1/2
          rounded-full bg-purple-500/[0.06]
          blur-[130px]
          sm:h-[600px] sm:w-[600px]
          2xl:h-[900px] 2xl:w-[900px]
        "
      />

      {/* Floating book animation */}
      {!reducedMotion && (
        <>
          <motion.div
            animate={{
              y: [0, -35, 0],
              rotate: [0, 8, 0],
              opacity: [0.15, 0.4, 0.15],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute left-[12%] top-[20%]
              text-violet-300/30
            "
          >
            <BookOpen size={36} />
          </motion.div>

          <motion.div
            animate={{
              y: [0, 40, 0],
              rotate: [0, -10, 0],
              opacity: [0.15, 0.4, 0.15],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute right-[13%] top-[30%]
              text-indigo-300/30
            "
          >
            <GraduationCap size={44} />
          </motion.div>

          <motion.div
            animate={{
              x: [0, 30, 0],
              y: [0, -20, 0],
              rotate: [0, 12, 0],
              opacity: [0.1, 0.35, 0.1],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute bottom-[20%] left-[40%]
              text-purple-300/30
            "
          >
            <Pencil size={30} />
          </motion.div>

          <motion.div
            animate={{
              y: [0, -30, 0],
              rotate: [0, -8, 0],
              opacity: [0.1, 0.35, 0.1],
            }}
            transition={{
              duration: 11,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute bottom-[25%] right-[25%]
              text-violet-300/25
            "
          >
            <BookMarked size={38} />
          </motion.div>

          {/* Rotating academic rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 70,
              repeat: Infinity,
              ease: "linear",
            }}
            className="
              absolute -right-28 top-[10%]
              h-64 w-64 rounded-full
              border border-indigo-400/[0.08]
              sm:h-[450px] sm:w-[450px]
              2xl:h-[650px] 2xl:w-[650px]
            "
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 80,
              repeat: Infinity,
              ease: "linear",
            }}
            className="
              absolute -left-28 bottom-[5%]
              h-56 w-56 rounded-full
              border border-violet-400/[0.08]
              sm:h-[380px] sm:w-[380px]
              2xl:h-[550px] 2xl:w-[550px]
            "
          />
        </>
      )}

      {/* Background grid */}
      <div
        className="
          absolute inset-0 opacity-30
          bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)]
          bg-[size:45px_45px]
          sm:bg-[size:70px_70px]
          2xl:bg-[size:90px_90px]
        "
      />

      {/* Bottom fade */}
      <div
        className="
          absolute inset-x-0 bottom-0
          h-40 bg-gradient-to-t
          from-[#080711]/50 to-transparent
        "
      />
    </div>
  );
}

// ==========================================
// EDUCATION CARD
// ==========================================

function EducationCard({ edu, index, reducedMotion }) {
  const Icon = GraduationCap;

  return (
    <motion.article
      initial={{
        opacity: 0,
        x: reducedMotion ? 0 : index % 2 === 0 ? -65 : 65,
        y: reducedMotion ? 0 : 20,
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
        duration: 0.85,
        delay: reducedMotion ? 0 : index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        reducedMotion
          ? {}
          : {
              y: -8,
              transition: { duration: 0.3 },
            }
      }
      className="
        group relative isolate flex h-full min-w-0
        flex-col overflow-hidden
        rounded-2xl sm:rounded-3xl
        border border-white/[0.07]
        bg-[#100e1b]/75
        p-5 sm:p-6 lg:p-7
        2xl:p-9
        backdrop-blur-2xl
        transition-all duration-500
        hover:border-violet-400/30
        hover:shadow-[0_20px_70px_rgba(139,92,246,0.13)]
      "
    >

      {/* Gradient background */}
      <div
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-gradient-to-br
          from-violet-500/[0.12]
          via-transparent
          to-indigo-500/[0.08]
          opacity-50
          transition-opacity duration-500
          group-hover:opacity-100
        "
      />

      {/* Top gradient line */}
      <div
        className="
          absolute inset-x-0 top-0 h-px
          bg-gradient-to-r
          from-transparent
          via-violet-400/50
          to-transparent
        "
      />

      {/* Background icon */}
      <motion.div
        animate={
          reducedMotion
            ? {}
            : {
                rotate: [0, 8, 0],
                y: [0, -8, 0],
              }
        }
        transition={{
          duration: 7 + index,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none absolute
          -right-5 top-20
          text-violet-400/[0.045]
        "
      >
        <School size={130} />
      </motion.div>

      <div className="relative z-10 flex h-full flex-col">

        {/* Icon */}
        <div
          className="
            mb-6 flex h-14 w-14 shrink-0
            items-center justify-center
            rounded-2xl
            border border-violet-400/20
            bg-violet-500/10
            text-violet-300
            shadow-[0_0_30px_rgba(139,92,246,0.10)]
            sm:h-16 sm:w-16
            2xl:h-20 2xl:w-20
          "
        >
          <Icon size={27} className="2xl:h-9 2xl:w-9" />
        </div>

        {/* Year */}
        <div
          className="
            mb-3 flex items-center gap-2
            font-mono text-[10px]
            uppercase tracking-[0.2em]
            text-violet-300/70
            sm:text-xs
          "
        >
          <CalendarDays size={14} />
          {edu.year}
        </div>

        {/* Degree */}
        <h3
          className="
            text-base font-semibold
            leading-7 text-white
            sm:text-lg sm:leading-8
            lg:text-xl
            2xl:text-2xl
          "
        >
          {edu.degree}
        </h3>

        {/* College */}
        <p
          className="
            mt-3 flex-1
            text-xs font-light
            leading-7 text-white/45
            sm:text-sm sm:leading-7
            lg:text-[15px]
            2xl:text-base 2xl:leading-8
          "
        >
          {edu.college}, {edu.location}
        </p>

        {/* Divider */}
        <div
          className="
            my-5 h-px w-full
            bg-gradient-to-r
            from-violet-400/25
            via-white/[0.08]
            to-transparent
          "
        />

        {/* Grade */}
        <div className="flex items-center justify-between gap-3">

          <div
            className="
              inline-flex items-center gap-2
              rounded-full
              border border-violet-400/20
              bg-violet-500/[0.08]
              px-3 py-2
              sm:px-4
              2xl:px-5 2xl:py-2.5
            "
          >
            <GraduationCap
              size={15}
              className="text-violet-300"
            />

            <span
              className="
                font-mono text-xs font-semibold
                text-violet-200
                sm:text-sm
                2xl:text-base
              "
            >
              {edu.grade}
            </span>
          </div>

          <span
            className="
              text-[9px] uppercase
              tracking-[0.15em]
              text-white/25
              sm:text-[10px]
            "
          >
            Grade
          </span>
        </div>

        {/* Bottom animated line */}
        <motion.div
          initial={{ width: "0%" }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true }}
          transition={{
            duration: 1.3,
            delay: index * 0.12,
          }}
          className="
            mt-6 h-[2px]
            rounded-full
            bg-gradient-to-r
            from-violet-500
            via-fuchsia-400
            to-transparent
          "
        />

      </div>
    </motion.article>
  );
}

// ==========================================
// CERTIFICATION CARD
// ==========================================

function CertificationCard({ cert, index, reducedMotion }) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        x: reducedMotion ? 0 : index % 2 === 0 ? -55 : 55,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.8,
        delay: reducedMotion ? 0 : index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        reducedMotion
          ? {}
          : {
              y: -5,
              transition: { duration: 0.25 },
            }
      }
      className="
        group relative flex min-w-0
        items-center gap-4
        overflow-hidden
        rounded-2xl
        border border-white/[0.07]
        bg-[#100e1b]/65
        p-4 sm:p-5 lg:p-6
        2xl:p-8
        backdrop-blur-xl
        transition-all duration-300
        hover:border-violet-400/30
        hover:bg-violet-500/[0.06]
        hover:shadow-[0_15px_50px_rgba(139,92,246,0.10)]
      "
    >

      {/* Hover background */}
      <div
        className="
          pointer-events-none absolute inset-0
          bg-gradient-to-r
          from-violet-500/[0.08]
          to-transparent
          opacity-0
          transition-opacity duration-500
          group-hover:opacity-100
        "
      />

      {/* Certification icon */}
      <div
        className={`
          relative flex h-12 w-12 shrink-0
          items-center justify-center
          rounded-xl
          bg-gradient-to-br ${cert.color}
          border border-white/[0.08]
          text-2xl
          sm:h-14 sm:w-14
          2xl:h-16 2xl:w-16
        `}
      >
        {cert.icon}
      </div>

      {/* Certification details */}
      <div className="relative min-w-0 flex-1">

        <h4
          className="
            text-sm font-semibold
            leading-6 text-white
            transition-colors
            group-hover:text-violet-200
            sm:text-base
            2xl:text-lg
          "
        >
          {cert.name}
        </h4>

        <p
          className="
            mt-1 text-[11px]
            leading-5 text-white/40
            sm:text-xs
            2xl:text-sm
          "
        >
          {cert.issuer}
        </p>

        <div
          className="
            mt-2 flex flex-wrap
            items-center gap-1.5
            text-[10px] text-violet-300/60
            sm:text-xs
          "
        >
          <CalendarDays size={12} />
          {cert.period}
        </div>

      </div>

      {/* Award icon */}
      <div
        className="
          relative flex h-8 w-8
          shrink-0 items-center
          justify-center rounded-full
          border border-violet-400/20
          bg-violet-500/[0.07]
          text-violet-300
          opacity-60
          transition-all duration-300
          group-hover:scale-110
          group-hover:opacity-100
          sm:h-9 sm:w-9
        "
      >
        <Award size={17} />
      </div>

    </motion.article>
  );
}

// ==========================================
// MAIN EDUCATION SECTION
// ==========================================

export default function Education() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="
        relative isolate w-full overflow-hidden
        py-14 sm:py-20
        lg:py-24 2xl:py-32
        min-[2560px]:py-36
      "
    >

      {/* Animated background */}
      <EducationBackground reducedMotion={reducedMotion} />

      {/* SAME RESPONSIVE CONTAINER AS EXPERIENCE */}
      <div
        className="
          relative z-10 mx-auto
          w-full max-w-[1600px]
          px-6
          sm:px-8
          lg:px-10
          xl:px-10
          2xl:px-12
        "
      >

        {/* =====================================
            SECTION HEADING
        ====================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          className="
            mb-9 sm:mb-12
            lg:mb-16 2xl:mb-20
          "
        >

          <motion.p
            variants={fadeUp}
            className="
              mb-4 flex items-center gap-3
              font-mono text-[10px]
              uppercase tracking-[0.28em]
              text-violet-300/80
              sm:text-xs sm:tracking-[0.35em]
            "
          >
            <span className="h-px w-7 bg-violet-400 sm:w-10" />
            05 — Education
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="
              max-w-5xl
              text-[clamp(2.4rem,6vw,5.5rem)]
              font-light leading-[1.08]
              tracking-tight
              2xl:text-[6.5rem]
              min-[2560px]:max-w-[1400px]
              min-[2560px]:text-[7.5rem]
            "
          >
            <span className="text-white">
              Academic
            </span>

            <br />

            <span
              className="
                bg-gradient-to-r
                from-violet-200
                via-fuchsia-300
                to-indigo-300
                bg-clip-text italic
                text-transparent
              "
            >
              Background.
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="
              mt-5 max-w-3xl
              text-[13px] leading-7
              text-white/50
              sm:mt-6 sm:text-base sm:leading-8
              2xl:max-w-5xl 2xl:text-lg
              min-[2560px]:text-xl
            "
          >
            My academic journey has helped me build a strong
            foundation in engineering, programming, technical
            knowledge, and continuous learning.
          </motion.p>

        </motion.div>

        {/* =====================================
            EDUCATION CARDS
        ====================================== */}

        <div
          className="
            grid grid-cols-1
            gap-4
            sm:grid-cols-2 sm:gap-5
            xl:grid-cols-3 xl:gap-6
            2xl:gap-8
          "
        >
          {education.map((edu, index) => (
            <EducationCard
              key={edu.degree}
              edu={edu}
              index={index}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>

        {/* =====================================
            CERTIFICATIONS HEADING
        ====================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
            mt-14 mb-6
            sm:mt-20 sm:mb-8
            2xl:mt-28
          "
        >

          <div className="flex items-center gap-3">

            <div
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-xl
                border border-violet-400/20
                bg-violet-500/10
                text-violet-300
                sm:h-11 sm:w-11
              "
            >
              <Award size={21} />
            </div>

            <div>
              <p
                className="
                  font-mono text-[9px]
                  uppercase tracking-[0.25em]
                  text-violet-300/60
                  sm:text-[10px]
                "
              >
                Professional Development
              </p>

              <h3
                className="
                  mt-1 text-lg font-semibold
                  text-white sm:text-xl
                  2xl:text-2xl
                "
              >
                Certifications
              </h3>
            </div>

          </div>

        </motion.div>

        {/* =====================================
            CERTIFICATION CARDS
        ====================================== */}

        <div
          className="
            grid grid-cols-1
            gap-4
            sm:grid-cols-2
            lg:gap-5
            2xl:gap-7
          "
        >
          {certifications.map((cert, index) => (
            <CertificationCard
              key={cert.name}
              cert={cert}
              index={index}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>

        {/* =====================================
            BOTTOM ACADEMIC NOTE
        ====================================== */}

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
            mt-8 flex items-center gap-3
            text-[10px] text-white/30
            sm:mt-10 sm:text-xs
            2xl:mt-14
          "
        >
          <Sparkles
            size={15}
            className="shrink-0 text-violet-400/70"
          />

          Committed to continuous learning and professional growth.

        </motion.div>

      </div>
    </section>
  );
}
