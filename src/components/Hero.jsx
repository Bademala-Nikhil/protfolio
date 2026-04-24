import { motion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { useTypewriter } from "../hooks/useTypewriter";

export default function Hero() {
  const typed = useTypewriter(
    [
      "Associate Software Engineer",
      "Frontend Developer",
      "Java Full Stack Engineer",
      "Spring Boot Developer",
    ],
    75,
    2200
  );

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
      id="hero"
      className="relative min-h-screen overflow-hidden px-6 flex items-center justify-center"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Purple Glow */}
        <motion.div
          animate={{
            x: [0, 80, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[-120px] left-[-120px] w-[380px] h-[380px] bg-violet-600/20 blur-[120px] rounded-full"
        />

        {/* Pink Glow */}
        <motion.div
          animate={{
            x: [0, -60, 0],
            y: [0, 60, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[-140px] right-[-100px] w-[380px] h-[380px] bg-fuchsia-500/20 blur-[120px] rounded-full"
        />

        {/* Center Light */}
        <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-violet-500/10 blur-[140px] rounded-full -translate-x-1/2 -translate-y-1/2" />

        {/* Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center justify-center text-center">

        {/* STATUS */}
       {/* STATUS */}
<motion.div
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7 }}
  className="inline-flex items-center gap-5 px-5 py-3 rounded-full border border-violet-900/50 bg-violet-500/10 backdrop-blur-xl text-green-500 text-[11px] sm:text-xs font-semibold tracking-[0.25em] uppercase mb-10 mt-20"
>
          <motion.span
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
            }}
            className="w-2 h-2 rounded-full bg-green-400"
          />
          Available For Opportunities
        </motion.div>

        {/* NAME */}
        {/* NAME */}
<motion.h1
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 1,
    ease: "easeOut",
  }}
  className="leading-none mb-6 flex flex-wrap justify-center items-center gap-4 sm:gap-5"
  style={{
    fontFamily: "'Playfair Display', serif",
  }}
>
  <span className="text-white font-light text-[clamp(3rem,8vw,7rem)]">
    Bademala
  </span>

  <motion.span
    animate={{
      opacity: [0.8, 1, 0.8],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
    }}
    className=" font-normal bg-gradient-to-r from-violet-400 via-fuchsia-400 to-violet-200 bg-clip-text text-transparent text-[clamp(3rem,8vw,7rem)]"
  >
    Nikhil
  </motion.span>
</motion.h1>
        {/* ROLE */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.6,
            duration: 1,
          }}
          className="flex items-center justify-center flex-wrap gap-2 text-[12px] sm:text-sm md:text-base tracking-[0.35em] uppercase mb-8"
          style={{
            fontFamily: "'Inter', sans-serif",
          }}
        >
          <span className="text-white/40">&lt;</span>

          <span className="text-violet-400 font-medium whitespace-nowrap">
            {typed}
          </span>

          <motion.span
            animate={{
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
            }}
            className="text-violet-400"
          >
            |
          </motion.span>

          <span className="text-white/40">/&gt;</span>
        </motion.div>

        {/* BIO */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.8,
            duration: 1,
          }}
          className="text-white/60 text-[15px] sm:text-base md:text-lg font-light leading-relaxed max-w-3xl mx-auto mb-10 px-2"
          style={{
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          Building scalable web applications with modern frontend
technologies and strong backend fundamentals using Spring Boot
and REST APIs with{" "}
<span className="text-violet-500 font-bold">
  {months}+ months
</span>{" "}
of professional experience <span className="text-violet-500 font-bold">@ Stackly</span>
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1,
            duration: 0.8,
          }}
          className="flex items-center justify-center gap-5 flex-wrap"
        >
          {/* BUTTON 1 */}
          <motion.a
            whileHover={{
              scale: 1.07,
              y: -3,
              boxShadow: "0px 0px 35px rgba(168,85,247,0.45)",
            }}
            whileTap={{ scale: 0.96 }}
            href="#projects"
            className="group relative overflow-hidden px-8 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-sm sm:text-base font-semibold"
          >
            <span className="relative z-10">View My Work</span>

            <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition duration-300" />
          </motion.a>

          {/* BUTTON 2 */}
          <motion.a
            whileHover={{
              scale: 1.05,
              y: -3,
              borderColor: "#a855f7",
            }}
            whileTap={{ scale: 0.96 }}
            href="#contact"
            className="group flex items-center gap-2 px-8 py-3 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl text-white/80 hover:text-white text-sm sm:text-base font-medium transition-all duration-300"
          >
            <motion.div
              whileHover={{
                rotate: -10,
              }}
            >
              <Mail size={17} />
            </motion.div>

            Contact Me
          </motion.a>
        </motion.div>

        {/* SCROLL ICON */}
        <motion.div
          animate={{
            y: [0, 12, 0],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
          }}
          className="absolute bottom-8 hidden md:flex"
        >
          <a
            href="#about"
            className="w-10 h-10 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center text-white/50 hover:text-violet-400 transition"
          >
            <ArrowDown size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}