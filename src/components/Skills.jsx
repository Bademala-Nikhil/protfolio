import { useRef } from "react";
import { motion } from "framer-motion";

import {
  Code2,
  Globe,
  Database,
  ServerCog,
  Coffee,
  Wrench,
  Sparkles,
  Layers3,
  Cpu,
} from "lucide-react";

import { useScrollReveal } from "../hooks/useScrollReveal";
import { skills } from "../data/portfolio";

const skillIcons = {
  "Core Languages": <Code2 size={24} />,
  Frontend: <Globe size={24} />,
  "Backend & Frameworks": <ServerCog size={24} />,
  Databases: <Database size={24} />,
  "Java Concepts": <Coffee size={24} />,
  "Tools & DevOps": <Wrench size={24} />,
};

const skillDescriptions = {
  "Core Languages":
    "Strong programming foundation with expertise in Java, JavaScript, Python, and SQL for building scalable and efficient applications.",

  Frontend:
    "Creating responsive, interactive, and visually engaging user interfaces with modern frontend technologies and optimized user experiences.",

  "Backend & Frameworks":
    "Developing secure and scalable backend systems using Spring Boot, REST APIs, Hibernate, and enterprise-level Java frameworks.",

  Databases:
    "Designing and managing structured databases with optimized queries, data integrity, and high-performance database operations.",

  "Java Concepts":
    "Deep understanding of OOPs, multithreading, collections, exception handling, and modern Java concepts for enterprise applications.",

  "Tools & DevOps":
    "Experienced with modern development tools, version control systems, IDEs, debugging workflows, and productivity optimization tools.",
};

function SkillBar({ level }) {
  return (
    <div className="relative h-2 w-full bg-white/5 rounded-full overflow-hidden mt-1">
      {/* Main bar */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        transition={{
          duration: 1.6,
          ease: "easeOut",
        }}
        viewport={{ once: true }}
        className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-violet-300"
      />

      {/* Glow */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        transition={{
          duration: 1.6,
          ease: "easeOut",
        }}
        viewport={{ once: true }}
        className="absolute inset-y-0 left-0 rounded-full blur-md bg-violet-400/70"
      />
    </div>
  );
}

function SkillCard({ group, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.08,
        duration: 0.8,
      }}
      viewport={{ once: true }}
      whileHover={{
        y: -14,
        scale: 1.03,
      }}
      className="group relative overflow-hidden p-6 rounded-3xl border border-violet-500/10 bg-white/[0.03] backdrop-blur-xl hover:border-violet-400/40 transition-all duration-500 hover:shadow-[0_0_55px_rgba(168,85,247,0.28)]"
    >
      {/* Animated background glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-violet-500/10 via-transparent to-fuchsia-500/10" />

      {/* Floating light */}
      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="absolute top-0 right-0 w-24 h-24 bg-violet-500/10 blur-3xl rounded-full"
      />

      {/* Top */}
      <div className="relative flex items-center justify-between mb-5">
        <div className="flex items-center gap-4">

          {/* Icon */}
          <motion.div
            whileHover={{
              rotate: 8,
              scale: 1.1,
            }}
            className="w-14 h-14 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-300 shadow-[0_0_25px_rgba(168,85,247,0.15)]"
          >
            {skillIcons[group.category] || <Sparkles size={24} />}
          </motion.div>

          {/* Title */}
          <div>
            <h3 className="font-semibold text-white text-xl">
              {group.category}
            </h3>

            <p className="text-violet-300/70 text-[11px] uppercase tracking-[0.22em] mt-1">
              Modern Development Stack
            </p>
          </div>
        </div>

        {/* Percentage */}
        <div className="text-violet-300 font-semibold text-sm">
          {group.category === "Frontend" ? "100%" : `${group.level}%`}
        </div>
      </div>

      {/* Bar */}
      <SkillBar
        level={group.category === "Frontend" ? 100 : group.level}
      />

      {/* Description */}
      <p className="mt-6 text-sm sm:text-[15px] leading-8 text-white/55">
  {skillDescriptions[group.category]}
</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-7">
        {group.items.map((skill) => (
          <motion.span
            key={skill}
            whileHover={{
              scale: 1.08,
              y: -4,
            }}
            transition={{
              duration: 0.2,
            }}
            className="px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-medium text-violet-200 bg-violet-500/10 border border-violet-500/20 hover:bg-violet-500/20 hover:border-violet-400/40 transition-all duration-300"
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const sectionRef = useRef(null);
  const headRef = useScrollReveal();

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 sm:py-28 overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">

        {/* Purple glow */}
        <motion.div
          animate={{
            x: [0, 120, 0],
            y: [0, -80, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-0 left-0 w-[420px] h-[420px] bg-violet-600/20 blur-[150px] rounded-full"
        />

        {/* Pink glow */}
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 right-0 w-[420px] h-[420px] bg-fuchsia-500/20 blur-[150px] rounded-full"
        />

        {/* Center glow */}
        <div className="absolute top-1/2 left-1/2 w-[550px] h-[550px] bg-violet-500/10 blur-[180px] rounded-full -translate-x-1/2 -translate-y-1/2" />

        {/* Floating particles */}
        <motion.div
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
          }}
          className="absolute top-[20%] left-[15%] w-3 h-3 bg-violet-400 rounded-full blur-[2px]"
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
          className="absolute top-[60%] right-[20%] w-4 h-4 bg-fuchsia-400 rounded-full blur-[2px]"
        />

        <motion.div
          animate={{
            x: [0, 40, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
          className="absolute bottom-[15%] left-[40%] w-2 h-2 bg-violet-300 rounded-full blur-[2px]"
        />

        {/* Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:75px_75px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
          }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="section-label-line font-mono-dm text-[11px] tracking-[0.3em] uppercase text-violet-400 mb-5">
            02 — Skills
          </p>

          <motion.h2
            animate={{
              opacity: [0.9, 1, 0.9],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="font-display text-[clamp(2.8rem,7vw,5.5rem)] font-light leading-[1.05]"
            style={{
              background:
                "linear-gradient(90deg,#ffffff,#c084fc,#e879f9,#ffffff)",
              backgroundSize: "300% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: "shine 8s linear infinite",
            }}
          >
            Technical Expertise
          </motion.h2>

          <p className="max-w-3xl mt-6 text-white/55 text-sm sm:text-base leading-8">
            Passionate about building scalable, elegant, and
            high-performance applications using modern frontend
            technologies, Java backend systems, responsive UI
            architecture, and optimized development workflows.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {skills.map((group, i) => (
            <SkillCard
              key={group.category}
              group={group}
              index={i}
            />
          ))}
        </div>

        {/* Bottom Tags */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.3,
          }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="flex flex-wrap gap-4">

            {[
              "Clean Architecture",
              "REST APIs",
              "Performance Optimization",
              "Responsive UI",
              "Modern UI/UX",
              "Scalable Systems",
            ].map((item) => (
              <motion.div
                key={item}
                whileHover={{
                  scale: 1.08,
                  y: -4,
                }}
                className="px-5 py-3 rounded-2xl border border-violet-500/20 bg-violet-500/10 text-violet-200 text-sm backdrop-blur-xl"
              >
                {item}
              </motion.div>
            ))}

          </div>
        </motion.div>

      </div>
    </section>
  );
}