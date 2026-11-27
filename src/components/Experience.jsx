
import { motion, useReducedMotion } from "framer-motion";

import {
  Briefcase,
  CheckCircle2,
  CalendarDays,
  ClipboardList,
  Users,
  Target,
  FileText,
  TrendingUp,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

// ==========================================
// EXPERIENCE DATA
// ==========================================

const experience = {
  company: "Healthcare Department",
  role: "Project Coordinator",
  period: "March 2024 — October 2025",
  duration: "Completed",

  achievements: [
    {
      icon: Target,
      text: "Coordinated and supported the execution of healthcare projects, ensuring smooth day-to-day operations, timely task completion, and alignment with departmental objectives.",
    },
    {
      icon: CalendarDays,
      text: "Assisted in project planning, scheduling, tracking, and monitoring activities to ensure projects progressed according to defined timelines and priorities.",
    },
    {
      icon: FileText,
      text: "Maintained project documentation, reports, records, milestones, and deliverables to support effective project management and tracking.",
    },
    {
      icon: Users,
      text: "Collaborated with team members and relevant stakeholders to communicate project updates, coordinate activities, and resolve operational challenges.",
    },
    {
      icon: TrendingUp,
      text: "Monitored project progress, followed up on pending tasks, and supported the team in meeting deadlines and project requirements.",
    },
    {
      icon: ClipboardList,
      text: "Assisted in preparing progress reports, maintaining data records, and organizing project-related information for management review.",
    },
    {
      icon: CheckCircle2,
      text: "Supported administrative and coordination activities while ensuring proper documentation and adherence to departmental processes.",
    },
  ],

  technologies: [
    "Project Coordination",
    "Project Planning",
    "Task Management",
    "Documentation",
    "Progress Tracking",
    "Team Collaboration",
    "Reporting",
    "Communication",
  ],
};

// ==========================================
// ANIMATION VARIANTS
// ==========================================

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ==========================================
// BACKGROUND ANIMATION
// ==========================================

function ExperienceBackground({ reducedMotion }) {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

      {/* Amber ambient glow */}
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
          absolute -left-132 top-[5%]
          h-64 w-64 rounded-full
          bg-amber-500/10 blur-[100px]
          sm:h-[420px] sm:w-[420px]
          2xl:h-[600px] 2xl:w-[600px]
        "
      />

      {/* Indigo ambient glow */}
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
          duration: 21,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute -right-132 bottom-0
          h-72 w-72 rounded-full
          bg-indigo-500/15 blur-[110px]
          sm:h-[460px] sm:w-[460px]
          2xl:h-[650px] 2xl:w-[650px]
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
          <motion.div
            animate={{
              y: [0, -35, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
            }}
            className="
              absolute left-[12%] top-[25%]
              h-2 w-2 rounded-full
              bg-amber-300 blur-[2px]
            "
          />

          <motion.div
            animate={{
              y: [0, 40, 0],
              opacity: [0.2, 0.7, 0.2],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
            }}
            className="
              absolute right-[16%] top-[35%]
              h-3 w-3 rounded-full
              bg-indigo-300 blur-[2px]
            "
          />

          <motion.div
            animate={{
              x: [0, 40, 0],
              opacity: [0.2, 0.7, 0.2],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
            }}
            className="
              absolute bottom-[18%] left-[45%]
              h-2 w-2 rounded-full
              bg-purple-300 blur-[2px]
            "
          />

          {/* Rotating rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 65,
              repeat: Infinity,
              ease: "linear",
            }}
            className="
              absolute -right-28 top-[12%]
              h-64 w-64 rounded-full
              border border-indigo-400/[0.09]
              sm:h-[450px] sm:w-[450px]
              2xl:h-[650px] 2xl:w-[650px]
            "
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 75,
              repeat: Infinity,
              ease: "linear",
            }}
            className="
              absolute -left-28 bottom-[5%]
              h-56 w-56 rounded-full
              border border-amber-400/[0.08]
              sm:h-[380px] sm:w-[380px]
              2xl:h-[550px] 2xl:w-[550px]
            "
          />
        </>
      )}

      {/* Background grid */}
      <div className="
        absolute inset-0 opacity-30
        bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)]
        bg-[size:45px_45px]
        sm:bg-[size:70px_70px]
        2xl:bg-[size:90px_90px]
      " />

      {/* Bottom fade */}
      <div className="
        absolute inset-x-0 bottom-0
        h-40 bg-gradient-to-t
        from-[#080711]/50 to-transparent
      " />
    </div>
  );
}

// ==========================================
// ACHIEVEMENT ITEM
// ==========================================

function AchievementItem({ item, reducedMotion }) {
  const Icon = item.icon;

  return (
    <motion.li
      variants={fadeUp}
      whileHover={reducedMotion ? {} : { x: 5 }}
      className="
        group/item flex min-w-0 items-start
        gap-3 rounded-xl p-2
        transition-colors duration-300
        hover:bg-white/[0.025]
        sm:gap-4 sm:p-3
        2xl:gap-5 2xl:p-4
      "
    >
      <div className="
        mt-0.5 flex h-8 w-8 shrink-0
        items-center justify-center
        rounded-lg border border-amber-400/15
        bg-amber-400/[0.07]
        text-amber-300/80
        transition-all duration-300
        group-hover/item:border-amber-400/35
        group-hover/item:bg-amber-400/[0.13]
        sm:h-9 sm:w-9
        2xl:h-11 2xl:w-11
      ">
        <Icon size={16} className="sm:h-[18px] sm:w-[18px]" />
      </div>

      <p className="
        min-w-0 flex-1
        text-[13px] font-light
        leading-7 text-white/60
        transition-colors duration-300
        group-hover/item:text-white/85
        sm:text-sm sm:leading-7
        lg:text-[15px] lg:leading-8
        2xl:text-base 2xl:leading-9
      ">
        {item.text}
      </p>
    </motion.li>
  );
}

// ==========================================
// EXPERIENCE CARD
// ==========================================

function ExperienceCard({ reducedMotion }) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 55,
        scale: 0.98,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: 0.85,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        group relative w-full min-w-0
        overflow-hidden rounded-2xl
        border border-white/[0.08]
        bg-[#100e1b]/75
        p-4 backdrop-blur-2xl
        transition-all duration-500
        hover:border-amber-400/25
        hover:shadow-[0_20px_90px_rgba(99,102,241,0.12)]
        sm:rounded-3xl sm:p-6
        lg:p-8
        2xl:p-12
        min-[2560px]:p-14
      "
    >
      {/* Card glow */}
      <div className="
        pointer-events-none absolute -right-28 -top-28
        h-64 w-64 rounded-full
        bg-indigo-500/[0.10] blur-[100px]
        transition-all duration-700
        group-hover:bg-amber-500/[0.10]
        2xl:h-96 2xl:w-96
      " />

      {/* Top gradient border */}
      <div className="
        absolute inset-x-0 top-0 h-px
        bg-gradient-to-r
        from-transparent via-amber-400/50 to-transparent
      " />

      <div className="relative z-10">

        {/* Header */}
        <div className="
          flex flex-col gap-4
          sm:flex-row sm:items-start
          sm:justify-between
          lg:gap-6
        ">
          <div className="flex min-w-0 items-start gap-3 sm:gap-5">

            <motion.div
              whileHover={reducedMotion ? {} : {
                rotate: 8,
                scale: 1.08,
              }}
              className="
                flex h-12 w-12 shrink-0
                items-center justify-center
                rounded-xl border border-amber-400/20
                bg-gradient-to-br
                from-amber-400/15 to-indigo-500/10
                text-amber-300
                shadow-[0_0_30px_rgba(245,158,11,0.08)]
                sm:h-16 sm:w-16 sm:rounded-2xl
                2xl:h-20 2xl:w-20
              "
            >
              <Briefcase size={23} className="sm:h-7 sm:w-7 2xl:h-9 2xl:w-9" />
            </motion.div>

            <div className="min-w-0">
              <p className="
                mb-2 flex items-center gap-2
                font-mono text-[9px]
                uppercase tracking-[0.2em]
                text-amber-300/70
                sm:text-[10px] sm:tracking-[0.25em]
                2xl:text-xs
              ">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                {experience.company}
              </p>

              <h3 className="
                break-words text-xl font-semibold
                tracking-tight text-white
                sm:text-2xl lg:text-3xl
                2xl:text-4xl
              ">
                {experience.role}
              </h3>

              <p className="
                mt-2 text-xs text-white/40
                sm:text-sm 2xl:text-base
              ">
                Professional Experience
              </p>
            </div>
          </div>

          {/* Date and status */}
          <div className="
            flex flex-wrap items-center gap-2
            sm:flex-col sm:items-end
            sm:shrink-0
          ">
            <span className="
              inline-flex items-center gap-2
              rounded-full border border-white/10
              bg-white/[0.04] px-3 py-2
              font-mono text-[10px] text-white/60
              sm:text-xs
              2xl:px-4 2xl:py-2.5 2xl:text-sm
            ">
              <CalendarDays size={14} className="text-amber-300" />
              {experience.period}
            </span>

            <span className="
              inline-flex items-center gap-2
              rounded-full border border-emerald-400/15
              bg-emerald-400/[0.07]
              px-3 py-1.5
              text-[10px] font-medium
              text-emerald-300 sm:text-xs
            ">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Completed
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="
          my-6 h-px w-full
          bg-gradient-to-r
          from-amber-400/25 via-white/[0.08] to-transparent
          sm:my-8 2xl:my-10
        " />

        {/* Responsibilities heading */}
        <div className="mb-4 flex items-center gap-3 sm:mb-5">
          <div className="
            flex h-8 w-8 items-center justify-center
            rounded-lg bg-indigo-500/10 text-indigo-300
          ">
            <ClipboardList size={17} />
          </div>

          <h4 className="text-sm font-semibold text-white sm:text-base 2xl:text-lg">
            Key Responsibilities
          </h4>
        </div>

        {/* Achievements */}
        <motion.ul
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.1,
          }}
          className="
            grid grid-cols-1 gap-1
            md:grid-cols-2
            xl:gap-x-6
            2xl:gap-x-12
          "
        >
          {experience.achievements.map((item, index) => (
            <AchievementItem
              key={index}
              item={item}
              reducedMotion={reducedMotion}
            />
          ))}
        </motion.ul>

        {/* Skills */}
        <div className="
          mt-7 border-t border-white/[0.07]
          pt-6 sm:mt-8 sm:pt-7
          2xl:mt-10 2xl:pt-9
        ">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles size={16} className="text-amber-300" />

            <h4 className="text-xs font-semibold text-white/80 sm:text-sm 2xl:text-base">
              Skills & Responsibilities
            </h4>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 2xl:gap-3">
            {experience.technologies.map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                }}
                whileHover={reducedMotion ? {} : {
                  y: -3,
                  scale: 1.04,
                }}
                className="
                  rounded-full border border-indigo-400/20
                  bg-indigo-500/[0.08]
                  px-3 py-1.5
                  text-[10px] font-medium
                  text-indigo-200/90
                  transition-colors duration-300
                  hover:border-amber-400/30
                  hover:bg-amber-500/10
                  hover:text-amber-200
                  sm:px-3.5 sm:text-xs
                  2xl:px-5 2xl:py-2.5 2xl:text-sm
                "
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Animated bottom accent */}
        <div className="
          mt-7 h-[2px] w-full overflow-hidden
          rounded-full bg-white/[0.04]
          sm:mt-8
        ">
          <motion.div
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{
              duration: 1.8,
              ease: "easeOut",
            }}
            className="
              h-full rounded-full
              bg-gradient-to-r
              from-amber-400 via-indigo-400 to-purple-400
            "
          />
        </div>
      </div>
    </motion.article>
  );
}

// ==========================================
// MAIN EXPERIENCE SECTION
// ==========================================

export default function Experience() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="
        relative isolate w-full overflow-hidden
        py-14 sm:py-20
        lg:py-24 2xl:py-32
        min-[2560px]:py-36
      "
    >
      <ExperienceBackground reducedMotion={reducedMotion} />

      {/* WIDE RESPONSIVE CONTAINER */}
     
{/* SHARED RESPONSIVE CONTAINER */}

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

        {/* Heading */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.25,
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
              text-amber-300/80
              sm:text-xs sm:tracking-[0.35em]
            "
          >
            <span className="h-px w-7 bg-amber-400 sm:w-10" />
            03 — Experience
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
              Professional
            </span>

            <br />

            <span className="
              bg-gradient-to-r
              from-amber-200 via-amber-400
              to-indigo-300
              bg-clip-text italic text-transparent
            ">
              Experience.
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
            My professional journey includes project coordination,
            planning, team collaboration, documentation, and
            supporting the successful execution of projects.
          </motion.p>
        </motion.div>

        {/* Timeline and card */}
        <div className="relative">

          {/* Timeline line */}
          <div className="
            absolute bottom-0 left-[17px] top-0
            w-px bg-gradient-to-b
            from-amber-400/60
            via-indigo-400/30
            to-transparent
            sm:left-[21px]
            lg:left-[25px]
            2xl:left-[30px]
          " />

          <div className="
  relative flex items-start
  gap-3
  sm:gap-4
  lg:gap-5
  2xl:gap-6
">

            {/* Timeline marker */}
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.5,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="
                relative z-10 mt-5
                flex h-9 w-9 shrink-0
                items-center justify-center
                rounded-full border-2
                border-amber-400/50
                bg-[#100e1b]
                shadow-[0_0_25px_rgba(245,158,11,0.18)]
                sm:h-11 sm:w-11
                lg:mt-7 lg:h-13 lg:w-13
                2xl:h-16 2xl:w-16
              "
            >
              <div className="
                h-3 w-3 rounded-full
                bg-amber-400
                shadow-[0_0_15px_rgba(245,158,11,0.8)]
                sm:h-4 sm:w-4
              " />
            </motion.div>

            {/* Full width experience card */}
           <div className="min-w-0 flex-1 w-full pb-4">
  <ExperienceCard reducedMotion={reducedMotion} />
</div>
          </div>
        </div>

        {/* Bottom note */}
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
            mt-7 flex items-center gap-2
            pl-12 text-[10px] text-white/30
            sm:pl-14 sm:text-xs
            lg:pl-16
            2xl:mt-10 2xl:pl-20
          "
        >
          <ArrowUpRight size={14} className="shrink-0 text-amber-400/60" />
          Focused on coordination, planning, communication, and delivery.
        </motion.div>
      </div>
    </section>
  );
}
