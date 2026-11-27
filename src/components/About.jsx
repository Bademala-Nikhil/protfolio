
import { useScrollReveal } from "../hooks/useScrollReveal";
import {
  personal,
  about,
  projects,
  certifications,
} from "../data/portfolio";

import {
  MapPin,
  Mail,
  Phone,
  Building2,
  Code2,
  Server,
  Database,
  Layers,
  Wrench,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import { motion } from "framer-motion";

const iconMap = {
  Code2,
  Server,
  Database,
  Layers,
  Wrench,
};

const meta = [
  {
    icon: Building2,
    label: "Current Role",
    value: personal.title + " — Frontend Developer",
  },
 
  {
    icon: MapPin,
    label: "Location",
    value: personal.location,
  },
  {
    icon: Mail,
    label: "Email",
    value: personal.email,
    href: `mailto:${personal.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: personal.phone,
    href: `tel:${personal.phone}`,
  },
];

const particles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  top: `${(i * 17 + 8) % 95}%`,
  delay: i * 0.35,
  duration: 5 + (i % 5),
  size: 3 + (i % 4),
}));

export default function About() {
  const headRef = useScrollReveal();
  const introRef = useScrollReveal();

  const stats = [
    {
      number: `${projects.length}+`,
      label: "Projects",
      description: "Development & practical work",
    },
    {
      number: `${certifications.length}`,
      label: "Certifications",
      description: "Professional learning",
    },
    {
      number: "5+",
      label: "Technical Areas",
      description: "Frontend & backend expertise",
    },
  ];

  // Animation settings
  const leftAnimation = {
    hidden: {
      opacity: 0,
      x: -80,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const containerAnimation = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <section
      id="about"
      className="
        relative isolate w-full overflow-hidden
        py-16 sm:py-20 lg:py-24 2xl:py-32
        px-4 sm:px-6 lg:px-8 2xl:px-12
      "
    >
      {/* ================================= */}
      {/* ANIMATED BACKGROUND */}
      {/* ================================= */}

      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">

        {/* Purple Glow */}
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
          className="
            absolute -top-20 -left-32
            w-[300px] h-[300px]
            sm:w-[400px] sm:h-[400px]
            2xl:w-[600px] 2xl:h-[600px]
            bg-violet-600/20 blur-[120px]
            2xl:blur-[180px] rounded-full
          "
        />

        {/* Pink Glow */}
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute bottom-0 right-0
            w-[300px] h-[300px]
            sm:w-[400px] sm:h-[400px]
            2xl:w-[600px] 2xl:h-[600px]
            bg-fuchsia-500/15 blur-[120px]
            2xl:blur-[180px] rounded-full
          "
        />

        {/* Center Glow */}
        <motion.div
          animate={{
            opacity: [0.1, 0.3, 0.1],
            scale: [0.9, 1.2, 0.9],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute top-1/2 left-1/2
            -translate-x-1/2 -translate-y-1/2
            w-[400px] h-[400px]
            sm:w-[500px] sm:h-[500px]
            2xl:w-[800px] 2xl:h-[800px]
            bg-violet-500/10 blur-[130px]
            2xl:blur-[200px] rounded-full
          "
        />

        {/* Animated Grid */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(168,85,247,0.07) 1px, transparent 1px),
              linear-gradient(90deg, rgba(168,85,247,0.07) 1px, transparent 1px)
            `,
            backgroundSize: "65px 65px",
          }}
        />

        {/* Floating Particles */}
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{
              opacity: 0,
              x: -100,
            }}
            animate={{
              opacity: [0, 0.8, 0],
              x: [-100, 350],
              y: [0, -35, 35],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              top: particle.top,
              left: 0,
              width: particle.size,
              height: particle.size,
            }}
            className="
              absolute rounded-full bg-violet-400
              shadow-[0_0_12px_rgba(168,85,247,0.8)]
            "
          />
        ))}

        {/* Animated Horizontal Light */}
        <motion.div
          animate={{
            x: ["-100%", "150%"],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
          className="
            absolute top-[35%] left-0
            w-48 2xl:w-72 h-[1px]
            bg-gradient-to-r from-transparent
            via-violet-400 to-transparent
          "
        />

      </div>

      {/* ================================= */}
      {/* MAIN CONTAINER */}
      {/* ================================= */}

      <div
        className="
          relative mx-auto w-full
          max-w-[2200px]
        "
      >

        {/* ================================= */}
        {/* SECTION HEADING */}
        {/* ================================= */}

        <motion.div
          ref={headRef}
          initial="hidden"
          whileInView="visible"
          variants={leftAnimation}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12 sm:mb-16 2xl:mb-20"
        >
          <div className="flex items-center gap-3 mb-5 2xl:mb-7">

            <span className="w-10 2xl:w-16 h-[1px] bg-violet-400" />

            <p className="
              font-mono text-[11px] 2xl:text-sm
              tracking-[0.3em] uppercase text-violet-400
            ">
              {about.eyebrow}
            </p>

            <Sparkles
              size={16}
              className="text-fuchsia-400 2xl:w-5 2xl:h-5"
            />

          </div>

          <h2 className="
            font-display font-light text-white
            leading-[1.1]
            text-[clamp(2.3rem,5vw,5.5rem)]
            2xl:text-[clamp(5rem,5vw,7rem)]
          ">
            Building Digital Experiences

            <span className="
              block bg-gradient-to-r
              from-violet-400 via-fuchsia-400 to-purple-200
              bg-clip-text text-transparent
            ">
              That Matter.
            </span>
          </h2>

          <p className="
            mt-6 2xl:mt-8
            max-w-4xl 2xl:max-w-6xl
            text-white/50
            text-sm sm:text-base 2xl:text-xl
            leading-8 2xl:leading-10
          ">
            {about.introduction}
          </p>
        </motion.div>

        {/* ================================= */}
        {/* INTRODUCTION */}
        {/* ================================= */}

        <motion.div
          ref={introRef}
          initial="hidden"
          whileInView="visible"
          variants={containerAnimation}
          viewport={{ once: true, amount: 0.1 }}
          className="space-y-8 2xl:space-y-12"
        >

          {/* PROFILE HIGHLIGHT */}
          <motion.div
            variants={leftAnimation}
            className="
              relative p-5 sm:p-8 lg:p-10 2xl:p-14
              rounded-2xl sm:rounded-3xl
              border border-violet-500/20
              bg-gradient-to-br from-violet-500/10
              via-white/[0.03] to-transparent
              backdrop-blur-xl overflow-hidden
            "
          >

            <div className="
              absolute top-0 right-0
              w-40 h-40 2xl:w-64 2xl:h-64
              bg-violet-500/10 blur-[70px]
              2xl:blur-[110px] rounded-full
            " />

            <div className="relative">

              <div className="flex items-center gap-3 mb-5 2xl:mb-7">

                <div className="
                  w-10 h-10 2xl:w-14 2xl:h-14
                  rounded-xl bg-violet-500/20
                  flex items-center justify-center
                ">
                  <Sparkles
                    className="text-violet-300"
                    size={20}
                  />
                </div>

                <h3 className="
                  text-white text-lg sm:text-xl
                  2xl:text-2xl font-medium
                ">
                  About Me
                </h3>

              </div>

              <p className="
                text-white/60 text-sm sm:text-base
                2xl:text-xl leading-8 2xl:leading-10
                max-w-[1800px]
              ">
                {about.introduction}
              </p>

            </div>
          </motion.div>

          {/* ================================= */}
          {/* EXPERTISE POINTS */}
          {/* ================================= */}

          <div className="pt-6 sm:pt-8 2xl:pt-12">

            <motion.div
              variants={leftAnimation}
              className="mb-8 sm:mb-10 2xl:mb-14"
            >

              <p className="
                text-violet-400 font-mono
                text-[11px] 2xl:text-sm
                tracking-[0.3em] uppercase mb-3
              ">
                What I Do
              </p>

              <h3 className="
                text-white text-2xl sm:text-3xl
                lg:text-4xl 2xl:text-5xl
                font-light font-display
              ">
                My Technical Expertise
              </h3>

            </motion.div>

            <div className="relative">

              {/* Timeline Line */}
              <div className="
                absolute left-[19px] 2xl:left-[27px]
                top-5 bottom-5 w-[1px]
                bg-gradient-to-b from-violet-500
                via-fuchsia-500 to-transparent
              " />

              <div className="space-y-5 sm:space-y-6 2xl:space-y-8">

                {about.sections.map((item, index) => {

                  const Icon = iconMap[item.icon] || Code2;

                  return (
                    <motion.div
                      key={item.id}
                      variants={leftAnimation}
                      whileHover={{
                        x: 8,
                        borderColor: "rgba(168,85,247,0.5)",
                      }}
                      className="
                        relative pl-12 sm:pl-14
                        2xl:pl-20 p-5 sm:p-7
                        2xl:p-10 rounded-2xl
                        border border-violet-500/10
                        bg-white/[0.025] backdrop-blur-xl
                        transition-all duration-300
                        hover:bg-violet-500/[0.06]
                      "
                    >

                      {/* Timeline Point */}
                      <motion.div
                        animate={{
                          boxShadow: [
                            "0 0 0px rgba(168,85,247,0.2)",
                            "0 0 18px rgba(168,85,247,0.7)",
                            "0 0 0px rgba(168,85,247,0.2)",
                          ],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: index * 0.3,
                        }}
                        className="
                          absolute left-[8px] 2xl:left-[16px]
                          top-7 2xl:top-10
                          w-6 h-6 2xl:w-8 2xl:h-8
                          rounded-full border
                          border-violet-400/60
                          bg-[#100b20]
                          flex items-center justify-center
                        "
                      >
                        <span className="
                          w-2 h-2 2xl:w-3 2xl:h-3
                          rounded-full bg-violet-400
                        " />
                      </motion.div>

                      {/* Content */}
                      <div className="
                        flex flex-col sm:flex-row
                        gap-4 sm:gap-6 2xl:gap-8
                      ">

                        <div className="
                          w-12 h-12 2xl:w-16 2xl:h-16
                          shrink-0 rounded-xl
                          bg-violet-500/10
                          border border-violet-500/20
                          flex items-center justify-center
                          text-violet-400
                        ">
                          <Icon size={22} />
                        </div>

                        <div className="flex-1 min-w-0">

                          <div className="
                            flex items-center justify-between
                            gap-3 mb-3 2xl:mb-5
                          ">

                            <h4 className="
                              text-white text-base sm:text-lg
                              2xl:text-2xl font-medium
                            ">
                              {item.title}
                            </h4>

                            <span className="
                              shrink-0 text-violet-400/50
                              font-mono text-xs 2xl:text-base
                            ">
                              {String(index + 1).padStart(2, "0")}
                            </span>

                          </div>

                          <p className="
                            text-white/50 text-sm
                            sm:text-base 2xl:text-xl
                            leading-7 2xl:leading-10
                          ">
                            {item.description}
                          </p>

                        </div>

                      </div>

                    </motion.div>
                  );
                })}

              </div>
            </div>

          </div>

          {/* ================================= */}
          {/* MY PHILOSOPHY */}
          {/* ================================= */}

          <motion.div
            variants={leftAnimation}
            whileHover={{ y: -5 }}
            className="
              relative mt-10 2xl:mt-16
              p-6 sm:p-9 2xl:p-14
              rounded-2xl sm:rounded-3xl
              border border-fuchsia-500/20
              bg-gradient-to-br from-violet-500/10
              via-fuchsia-500/[0.05] to-transparent
              backdrop-blur-xl overflow-hidden
            "
          >

            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.1, 0.25, 0.1],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
              className="
                absolute -right-10 -top-10
                w-48 h-48 2xl:w-72 2xl:h-72
                bg-fuchsia-500/20 blur-[80px]
                2xl:blur-[120px] rounded-full
              "
            />

            <div className="relative">

              <p className="
                text-fuchsia-400 font-mono
                text-[11px] 2xl:text-sm
                tracking-[0.3em] uppercase mb-5
              ">
                My Development Philosophy
              </p>

              <p className="
                text-white/70 text-sm sm:text-base
                2xl:text-xl leading-8 2xl:leading-10
              ">
                {about.philosophy}
              </p>

            </div>

          </motion.div>

          {/* ================================= */}
          {/* SKILLS */}
          {/* ================================= */}

          <motion.div
            variants={leftAnimation}
            className="pt-8 sm:pt-10 2xl:pt-14"
          >

            <p className="
              text-violet-400 font-mono
              text-[11px] 2xl:text-sm
              tracking-[0.3em] uppercase mb-5 2xl:mb-8
            ">
              Technologies I Work With
            </p>

            <div className="flex flex-wrap gap-2.5 sm:gap-3 2xl:gap-5">

              {[
                "React.js",
                "JavaScript",
                "HTML5",
                "CSS3",
                "Tailwind CSS",
                "Java",
                "Spring Boot",
                "REST APIs",
                "Python",
                "MySQL",
                "SQL",
                "Git",
                "GitHub",
              ].map((skill, index) => (

                <motion.span
                  key={skill}
                  initial={{
                    opacity: 0,
                    x: -40,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.06,
                  }}
                  whileHover={{
                    y: -5,
                    scale: 1.06,
                  }}
                  className="
                    px-3.5 py-2 sm:px-4 sm:py-2.5
                    2xl:px-6 2xl:py-3
                    rounded-full bg-violet-500/10
                    border border-violet-500/20
                    text-violet-300 text-xs sm:text-sm
                    2xl:text-base
                    hover:bg-violet-500/20
                    hover:border-violet-400/50
                    transition-all duration-300
                  "
                >
                  {skill}
                </motion.span>

              ))}

            </div>

          </motion.div>

          {/* ================================= */}
          {/* STATISTICS */}
          {/* ================================= */}

          <div className="
            grid grid-cols-1 sm:grid-cols-3
            gap-4 sm:gap-5 2xl:gap-8
            pt-8 sm:pt-12 2xl:pt-16
          ">

            {stats.map((stat, index) => (

              <motion.div
                key={stat.label}
                initial={{
                  opacity: 0,
                  x: -70,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.2,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                className="
                  group relative overflow-hidden
                  p-6 sm:p-8 2xl:p-12
                  rounded-2xl sm:rounded-3xl
                  border border-violet-500/10
                  bg-white/[0.03] backdrop-blur-xl
                  text-center transition-all duration-500
                  hover:border-violet-400/40
                  hover:shadow-[0_0_45px_rgba(168,85,247,0.2)]
                "
              >

                <div className="
                  absolute inset-0
                  bg-gradient-to-br from-violet-500/10
                  to-fuchsia-500/5 opacity-0
                  group-hover:opacity-100
                  transition duration-500
                " />

                <div className="relative">

                  <div className="
                    font-display text-4xl sm:text-5xl
                    2xl:text-7xl font-light
                    bg-gradient-to-r from-violet-300
                    to-fuchsia-400 bg-clip-text text-transparent
                  ">
                    {stat.number}
                  </div>

                  <p className="
                    font-mono text-[11px] 2xl:text-sm
                    tracking-[0.2em] uppercase
                    text-white/60 mt-4 2xl:mt-6
                  ">
                    {stat.label}
                  </p>

                  <p className="
                    text-white/30 text-xs
                    sm:text-sm 2xl:text-base mt-2
                  ">
                    {stat.description}
                  </p>

                </div>

              </motion.div>

            ))}

          </div>

          {/* ================================= */}
          {/* PERSONAL INFORMATION */}
          {/* ================================= */}

          <div className="pt-10 sm:pt-14 2xl:pt-20">

            <motion.div
              variants={leftAnimation}
              className="mb-8 2xl:mb-12"
            >

              <p className="
                text-violet-400 font-mono
                text-[11px] 2xl:text-sm
                tracking-[0.3em] uppercase mb-3
              ">
                Get To Know Me
              </p>

              <h3 className="
                text-white text-2xl sm:text-3xl
                2xl:text-5xl font-light font-display
              ">
                Personal Information
              </h3>

            </motion.div>

            <div className="
              grid grid-cols-1 sm:grid-cols-2
              gap-4 sm:gap-5 2xl:gap-8
            ">

              {meta.map((item, index) => {

                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.label}
                    initial={{
                      opacity: 0,
                      x: -60,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.7,
                      delay: index * 0.12,
                    }}
                    whileHover={{ y: -5 }}
                    className="
                      flex items-center gap-4 2xl:gap-6
                      p-4 sm:p-5 2xl:p-8
                      rounded-2xl
                      border border-violet-500/10
                      bg-white/[0.03] backdrop-blur-xl
                      hover:border-violet-400/40
                      transition-all duration-300
                    "
                  >

                    <div className="
                      w-11 h-11 sm:w-12 sm:h-12
                      2xl:w-16 2xl:h-16
                      shrink-0 rounded-xl
                      bg-violet-500/10
                      flex items-center justify-center
                      text-violet-400
                    ">
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0">

                      <p className="
                        text-[10px] 2xl:text-xs
                        uppercase tracking-[0.25em]
                        text-white/30 mb-2
                      ">
                        {item.label}
                      </p>

                      {item.href ? (

                        <a
                          href={item.href}
                          className="
                            text-white/70 text-sm
                            sm:text-base 2xl:text-lg
                            break-all
                            hover:text-violet-300 transition
                          "
                        >
                          {item.value}
                        </a>

                      ) : (

                        <p className="
                          text-white/70 text-sm
                          sm:text-base 2xl:text-lg
                          break-words
                        ">
                          {item.value}
                        </p>

                      )}

                    </div>

                  </motion.div>
                );
              })}

            </div>

          </div>

          {/* ================================= */}
          {/* FINAL HIGHLIGHT */}
          {/* ================================= */}

          <motion.div
            variants={leftAnimation}
            className="
              mt-10 sm:mt-12 2xl:mt-16
              flex flex-col sm:flex-row
              items-start sm:items-center
              justify-between gap-5 2xl:gap-10
              p-5 sm:p-8 2xl:p-12
              rounded-2xl sm:rounded-3xl
              border border-violet-500/20
              bg-gradient-to-r from-violet-600/15
              via-fuchsia-500/10 to-transparent
            "
          >

            <div>

              <h3 className="
                text-white text-lg sm:text-xl
                2xl:text-3xl font-medium mb-2
              ">
                Let's Build Something Great
              </h3>

              <p className="
                text-white/50 text-sm
                sm:text-base 2xl:text-lg
                leading-7 2xl:leading-9
              ">
                Open to learning, collaboration,
                and exciting development opportunities.
              </p>

            </div>

            <motion.a
              href={`mailto:${personal.email}`}
              whileHover={{
                scale: 1.05,
                x: 5,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="
                shrink-0 flex items-center justify-center
                gap-2 px-6 py-3 2xl:px-9 2xl:py-4
                rounded-full bg-violet-500
                text-white text-sm 2xl:text-base
                hover:bg-violet-400 transition
              "
            >
              Contact Me
              <ArrowUpRight size={17} />
            </motion.a>

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}
