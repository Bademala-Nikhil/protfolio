import { useScrollReveal } from "../hooks/useScrollReveal";
import { personal } from "../data/portfolio";
import { MapPin, Mail, Phone, Building2 } from "lucide-react";
import { motion } from "framer-motion";

const meta = [
  {
    icon: Building2,
    label: "Current Role",
    value: "Associate Software Engineer — Frontend",
  },
  {
    icon: Building2,
    label: "Company",
    value: "Stackly",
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

export default function About() {
  const headRef = useScrollReveal();
  const textRef = useScrollReveal();
  const metaRef = useScrollReveal();

  const joiningDate = new Date("2025-10-03");
const currentDate = new Date();

let months =
  (currentDate.getFullYear() - joiningDate.getFullYear()) * 12 +
  (currentDate.getMonth() - joiningDate.getMonth());

if (currentDate.getDate() < joiningDate.getDate()) {
  months--;
}

months = months < 0 ? 0 : months;

  return (
    <section
      id="about"
      className="relative py-24 sm:py-28 px-6 overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Purple Glow */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -60, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-0 left-0 w-[350px] h-[350px] bg-violet-600/20 blur-[140px] rounded-full"
        />

        {/* Pink Glow */}
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 80, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-fuchsia-500/20 blur-[140px] rounded-full"
        />

        {/* Center Glow */}
        <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-violet-500/10 blur-[160px] rounded-full -translate-x-1/2 -translate-y-1/2" />

        {/* Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:70px_70px]" />
      </div>

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
          }}
          viewport={{ once: true }}
          className="text-start mb-16"
        >
          <p className="section-label-line font-mono-dm text-[11px] tracking-[0.3em] uppercase text-violet-500 mb-5">
            01 — About
          </p>

          <motion.h2
            animate={{
              opacity: [0.9, 1, 0.9],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="font-display text-[clamp(2.8rem,7vw,5.5rem)] font-light leading-[1.05] text-white"
          >
            Crafting Code{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-violet-200 bg-clip-text text-transparent">
              One Layer
            </span>{" "}
            at a Time
          </motion.h2>
        </motion.div>

        {/* Main Content */}
        <motion.div
          ref={textRef}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
          }}
          viewport={{ once: true }}
          className="space-y-7"
        >

          {/* Intro */}
          <p className="text-[15px] sm:text-[17px] text-white/60 font-light leading-[2]">
            I build modern, scalable web applications using
            <span className="text-violet-400 font-medium"> React</span>,
            <span className="text-violet-400 font-medium"> Vite</span>, and
            <span className="text-violet-400 font-medium">
              {" "}
              Tailwind CSS
            </span>
            , focusing on performance, clean architecture, and exceptional
            user experience.
          </p>

          {/* Engineering */}
          <p className="text-[15px] sm:text-[17px] text-white/60 font-light leading-[2]">
            With an engineering mindset, I approach development like a
            system — optimizing
            <span className="text-violet-300">
              {" "}
              rendering performance
            </span>
            ,
            <span className="text-violet-300">
              {" "}
              component reusability
            </span>
            , and
            <span className="text-violet-300">
              {" "}
              maintainability
            </span>{" "}
            to deliver efficient and scalable solutions.
          </p>

          {/* Backend */}
          <p className="text-[15px] sm:text-[17px] text-white/60 font-light leading-[2]">
            Backed by strong fundamentals in
            <span className="text-violet-300"> Core Java</span>,
            <span className="text-violet-300"> OOPs</span>,
            <span className="text-violet-300"> Multithreading</span>, and
            <span className="text-violet-300"> Collections</span>, I
            design systems with a deep understanding of how applications
            work beyond the UI.
          </p>

          {/* Spring */}
          <p className="text-[15px] sm:text-[17px] text-white/60 font-light leading-[2]">
            I have hands-on experience in building backend services using
            <span className="text-violet-300"> Spring Boot</span> and
            <span className="text-violet-300"> REST APIs</span>, along
            with database handling using
            <span className="text-violet-300"> MySQL</span> and
            <span className="text-violet-300"> SQL</span>.
          </p>

          {/* Performance */}
          <p className="text-[15px] sm:text-[17px] text-white/60 font-light leading-[2]">
            I focus on performance optimization through
            <span className="text-violet-300"> lazy loading</span>,
            <span className="text-violet-300"> code splitting</span>,
            <span className="text-violet-300">
              {" "}
              efficient state management
            </span>
            , and
            <span className="text-violet-300">
              {" "}
              minimal re-renders
            </span>
            , ensuring fast and smooth applications.
          </p>

          {/* Testing */}
          <p className="text-[15px] sm:text-[17px] text-white/60 font-light leading-[2]">
            I also value quality and reliability by practicing
            <span className="text-violet-300"> testing</span>,
            <span className="text-violet-300"> debugging</span>, and
            <span className="text-violet-300">
              {" "}
              continuous improvement
            </span>{" "}
            across every project I build.
          </p>

          {/* Highlight Card */}
          <motion.div
            whileHover={{
              scale: 1.02,
              y: -4,
            }}
            className="mt-8 p-6 sm:p-7 rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 via-violet-500/5 to-transparent backdrop-blur-xl hover:shadow-[0_0_40px_rgba(168,85,247,0.2)] transition-all duration-500"
          >
            <p className="text-[15px] sm:text-base text-white/70 leading-[2]">
              🚀 I combine
              <span className="text-violet-400">
                {" "}
                frontend creativity
              </span>{" "}
              with
              <span className="text-violet-400">
                {" "}
                backend logic
              </span>{" "}
              to build
              <span className="text-violet-400">
                {" "}
                intelligent, high-performance applications
              </span>{" "}
              that are both scalable and user-friendly.
            </p>
          </motion.div>

          {/* Skill Tags */}
          <div className="flex flex-wrap justify-center gap-3 pt-5">
            {[
              "React",
              "Vite",
              "Tailwind",
              "Java",
              "Spring Boot",
              "REST APIs",
              "MySQL",
              "Performance Optimization",
            ].map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: i * 0.08,
                }}
                whileHover={{
                  scale: 1.08,
                  y: -5,
                }}
                className="px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-[11px] sm:text-xs hover:bg-violet-500/20 hover:border-violet-400/40 transition-all duration-300 backdrop-blur-xl"
              >
                {skill}
              </motion.span>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-12">
            {[
             
  { num: `${months}+`, label: "Months Exp." },
  { num: "2+", label: "Projects" },
  { num: "2", label: "Certifications" },

            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: i * 0.15,
                  duration: 0.8,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                className="group relative overflow-hidden p-8 rounded-3xl border border-violet-500/10 bg-white/[0.03] backdrop-blur-xl text-center transition-all duration-500 hover:border-violet-400/40 hover:shadow-[0_0_45px_rgba(168,85,247,0.25)]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-fuchsia-500/5 opacity-0 group-hover:opacity-100 transition duration-500" />

                <div className="relative">
                  <div className="font-display text-5xl font-light bg-gradient-to-r from-violet-300 to-fuchsia-400 bg-clip-text text-transparent">
                    {s.num}
                  </div>

                  <div className="font-mono-dm text-[11px] tracking-[0.3em] uppercase text-white/40 mt-4">
                    {s.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Meta Info */}
          <div
            ref={metaRef}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-14"
          >
            {meta.map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: i * 0.1,
                  }}
                  whileHover={{
                    y: -5,
                  }}
                  className="flex items-start gap-4 p-5 rounded-2xl border border-violet-500/10 bg-white/[0.03] backdrop-blur-xl hover:border-violet-400/30 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400">
                    <Icon size={20} />
                  </div>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.25em] text-white/30 mb-2">
                      {item.label}
                    </p>

                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-white/70 hover:text-violet-300 transition"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-white/70">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

        </motion.div>
      </div>
    </section>
  );
}