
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
  Terminal,
} from "lucide-react";

import { skills } from "../data/portfolio";

// ==========================================
// SKILL CATEGORY ICONS
// ==========================================

const skillIcons = {
  "Frontend Development": <Globe size={25} />,
  "Backend & API Development": <ServerCog size={25} />,
  "Databases": <Database size={25} />,
  "Programming Languages": <Code2 size={25} />,
  "Java & Programming Concepts": <Coffee size={25} />,
  "Development Tools": <Wrench size={25} />,
  "Development Practices": <Layers3 size={25} />,
  "API Testing Tools": <Terminal size={25} />,
};

// ==========================================
// SKILL DESCRIPTIONS
// ==========================================

const skillDescriptions = {
  "Frontend Development":
    "Building responsive and user-friendly web interfaces with React.js, JavaScript, HTML5, CSS3, and Tailwind CSS. Focused on reusable components and cross-device compatibility.",

  "Backend & API Development":
    "Developing backend functionality using Python, FastAPI, Java, JDBC, Servlets, and JSP. Familiar with REST API development, API integration, and CRUD operations.",

  "Databases":
    "Working with relational databases, SQL queries, joins, data manipulation, database connectivity, and CRUD operations using MySQL, SQLite, Oracle, and SQL Server.",

  "Programming Languages":
    "Programming with Python, Java, Core Java, and JavaScript, with a foundation in problem-solving, application logic, and object-oriented programming.",

  "Java & Programming Concepts":
    "Understanding Core Java, OOPs, Data Structures, Collections Framework, Exception Handling, JDBC, and Java fundamentals.",

  "Development Tools":
    "Using Git and GitHub for version control, VS Code and Eclipse for development, Python IDLE for Python programming, and MySQL Workbench for database management.",

  "Development Practices":
    "Applying responsive web design, reusable components, debugging, database connectivity, API integration, and maintainable application development.",

  "API Testing Tools":
    "Testing, debugging, and documenting APIs using Postman and Swagger UI.",
};

// ==========================================
// ANIMATED SKILL ACCENT
// ==========================================

function SkillAccent() {
  return (
    <div className="relative mt-6 h-[3px] w-full overflow-hidden rounded-full bg-white/[0.06]">
      <motion.div
        initial={{ width: "0%" }}
        whileInView={{ width: "100%" }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{
          duration: 1.4,
          ease: "easeOut",
        }}
        className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-400 to-violet-300"
      />
    </div>
  );
}

// ==========================================
// SKILL CARD
// ==========================================

function SkillCard({ group, index }) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 55,
        scale: 0.96,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -8,
        transition: { duration: 0.25 },
      }}
      className="
       
  group relative isolate h-full min-w-0 overflow-hidden
  rounded-2xl sm:rounded-3xl
  border border-violet-500/15
  bg-[#100d1b]/75
  p-4 sm:p-5 lg:p-6
  2xl:p-8
  backdrop-blur-xl
  transition-colors duration-500
  hover:border-violet-400/40
  hover:shadow-[0_15px_65px_rgba(139,92,246,0.15)]
"
      
    >
      {/* Hover background */}
      <div
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-gradient-to-br from-violet-500/[0.12]
          via-transparent to-fuchsia-500/[0.08]
          opacity-0 transition-opacity duration-500
          group-hover:opacity-100
        "
      />

      {/* Animated corner glow */}
      <motion.div
        animate={{
          x: [0, 18, 0],
          y: [0, -15, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 8 + index,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none absolute -right-12 -top-12
          h-36 w-36 rounded-full
          bg-violet-500/10 blur-3xl
        "
      />

      <div className="relative z-10">
        {/* Card heading */}
        <div className="flex items-center gap-3 sm:gap-4">
          <motion.div
            whileHover={{
              rotate: 8,
              scale: 1.1,
            }}
            transition={{ duration: 0.25 }}
            className="
              flex h-12 w-12 shrink-0 items-center justify-center
              rounded-xl sm:h-14 sm:w-14 sm:rounded-2xl
              border border-violet-400/20
              bg-violet-500/10
              text-violet-300
              shadow-[0_0_25px_rgba(168,85,247,0.12)]
            "
          >
            {skillIcons[group.category] || <Sparkles size={25} />}
          </motion.div>

          <div className="min-w-0 flex-1">
            <h3
              className="
                break-words text-base font-semibold text-white
                sm:text-lg lg:text-xl
                2xl:text-2xl
              "
            >
              {group.category}
            </h3>

            <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-violet-300/65 sm:text-[10px] sm:tracking-[0.22em]">
              Technical Expertise
            </p>
          </div>

          <span
            className="
              shrink-0 rounded-full border border-violet-400/20
              bg-violet-500/10 px-2.5 py-1
              text-[10px] font-semibold text-violet-200
              sm:text-xs
            "
          >
            {String(group.items.length).padStart(2, "0")}
          </span>
        </div>

        {/* Animated accent */}
        <SkillAccent />

        {/* Description */}
        <p
          className="
            mt-5 text-[13px] leading-7 text-white/55
            sm:text-sm sm:leading-7
            lg:text-[15px] lg:leading-8
            2xl:text-base
          "
        >
          {skillDescriptions[group.category]}
        </p>

        {/* Skill tags */}
        <div className="mt-6 flex flex-wrap gap-2 sm:gap-2.5">
          {group.items.map((skill, skillIndex) => (
            <motion.span
              key={skill}
              initial={{
                opacity: 0,
                y: 10,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.35,
                delay: skillIndex * 0.045,
              }}
              whileHover={{
                y: -3,
                scale: 1.04,
              }}
              className="
                rounded-full
                border border-violet-400/15
                bg-violet-500/[0.08]
                px-3 py-1.5
                text-[10px] font-medium
                text-violet-200/90
                transition-all duration-300
                hover:border-fuchsia-400/40
                hover:bg-fuchsia-500/15
                hover:text-white
                sm:text-xs
                2xl:px-4 2xl:py-2 2xl:text-sm
              "
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

// ==========================================
// MAIN SKILLS SECTION
// ==========================================

export default function Skills() {
  const highlights = [
    "Responsive Web Design",
    "Reusable Components",
    "REST API Integration",
    "CRUD Operations",
    "Database Connectivity",
    "Debugging & Problem Solving",
  ];

  const headingWords = ["Technical", "Expertise"];

  return (
    <section
      id="skills"
      className="
        relative isolate overflow-hidden
        py-16 sm:py-20 lg:py-24
        2xl:py-32
        min-[2560px]:py-36
      "
    >
      {/* =====================================
          ANIMATED BACKGROUND
      ====================================== */}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* Purple glow */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -70, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute -left-40 top-0
            h-[280px] w-[280px]
            rounded-full bg-violet-600/20 blur-[110px]
            sm:h-[420px] sm:w-[420px] sm:blur-[150px]
            2xl:h-[600px] 2xl:w-[600px]
          "
        />

        {/* Pink glow */}
        <motion.div
          animate={{
            x: [0, -90, 0],
            y: [0, 90, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute -bottom-20 -right-40
            h-[300px] w-[300px]
            rounded-full bg-fuchsia-500/15 blur-[110px]
            sm:h-[450px] sm:w-[450px] sm:blur-[160px]
            2xl:h-[650px] 2xl:w-[650px]
          "
        />

        {/* Center glow */}
        <div
          className="
            absolute left-1/2 top-1/2
            h-[350px] w-[350px]
            -translate-x-1/2 -translate-y-1/2
            rounded-full bg-violet-500/[0.07] blur-[130px]
            sm:h-[550px] sm:w-[550px]
            2xl:h-[800px] 2xl:w-[800px]
          "
        />

        {/* Floating particles */}
        <motion.div
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
          }}
          className="absolute left-[12%] top-[20%] h-2 w-2 rounded-full bg-violet-400 blur-[2px]"
        />

        <motion.div
          animate={{
            y: [0, 35, 0],
            opacity: [0.2, 0.7, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
          className="absolute right-[15%] top-[55%] h-3 w-3 rounded-full bg-fuchsia-400 blur-[2px]"
        />

        <motion.div
          animate={{
            x: [0, 35, 0],
            opacity: [0.2, 0.7, 0.2],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
          }}
          className="absolute bottom-[12%] left-[42%] h-2 w-2 rounded-full bg-violet-300 blur-[2px]"
        />

        {/* Background grid */}
        <div
          className="
            absolute inset-0 opacity-40
            bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)]
            bg-[size:45px_45px]
            sm:bg-[size:65px_65px]
            2xl:bg-[size:85px_85px]
          "
        />
      </div>

      {/* =====================================
    MAIN CONTENT
====================================== */}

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
>        {/* Heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: 45,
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
            duration: 0.9,
            ease: "easeOut",
          }}
          className="mb-10 sm:mb-14 lg:mb-16 2xl:mb-20"
        >
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-violet-400 sm:mb-5 sm:text-xs sm:tracking-[0.35em]">
            <span className="mr-2 text-fuchsia-400">02</span>
            — Skills & Technologies
          </p>

          <motion.h2
            className="
              flex flex-wrap gap-x-3
              font-display font-light
              text-[clamp(2.5rem,6vw,5.5rem)]
              leading-[1.08]
              2xl:text-[6.5rem]
              min-[2560px]:text-[7.5rem]
            "
          >
            {headingWords.map((word, index) => (
              <motion.span
                key={word}
                initial={{
                  opacity: 0,
                  y: 35,
                  filter: "blur(10px)",
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.18,
                }}
                className={
                  index === 0
                    ? "text-white"
                    : "bg-gradient-to-r from-violet-300 via-fuchsia-300 to-white bg-clip-text text-transparent"
                }
              >
                {word}
              </motion.span>
            ))}
          </motion.h2>

          <motion.p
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
              duration: 0.8,
              delay: 0.4,
            }}
            className="
              mt-5 max-w-3xl
              text-[13px] leading-7 text-white/55
              sm:mt-6 sm:text-base sm:leading-8
              lg:max-w-4xl
              2xl:max-w-5xl 2xl:text-lg
            "
          >
            My technical skill set covers frontend development, backend
            programming, database management, and API integration. I enjoy
            creating responsive applications and developing practical
            solutions using modern development technologies.
          </motion.p>
        </motion.div>

        {/* Skill cards */}
       {/* Skill cards */}

<div
  className="
    grid w-full grid-cols-1
    gap-4
    sm:grid-cols-2 sm:gap-5
    lg:gap-6
    xl:grid-cols-3
    2xl:gap-8
  "
>
  {skills.map((group, index) => (
    <SkillCard
      key={group.category}
      group={group}
      index={index}
    />
  ))}
</div>
        {/* =====================================
            DEVELOPMENT HIGHLIGHTS
        ====================================== */}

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
            amount: 0.2,
          }}
          transition={{
            duration: 0.8,
          }}
          className="mt-14 sm:mt-20 2xl:mt-28"
        >
          <div className="mb-6 flex items-center gap-3 sm:mb-8">
            <Sparkles className="h-5 w-5 text-violet-400" />

            <h3 className="text-lg font-semibold text-white sm:text-xl 2xl:text-2xl">
              Development Highlights
            </h3>
          </div>

          <div className="flex flex-wrap gap-3 sm:gap-4">
            {highlights.map((item, index) => (
              <motion.div
                key={item}
                initial={{
                  opacity: 0,
                  scale: 0.9,
                  y: 15,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -4,
                  scale: 1.04,
                }}
                className="
                  rounded-xl sm:rounded-2xl
                  border border-violet-500/20
                  bg-violet-500/[0.08]
                  px-4 py-3
                  text-xs font-medium text-violet-200
                  backdrop-blur-xl
                  transition-colors duration-300
                  hover:border-fuchsia-400/40
                  hover:bg-fuchsia-500/10
                  sm:px-5 sm:py-3.5 sm:text-sm
                  2xl:px-7 2xl:py-4 2xl:text-base
                "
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
