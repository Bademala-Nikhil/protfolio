import { motion } from "framer-motion";

import { personal } from "../data/portfolio";

import {
  Heart,
  Mail,
  ArrowUp,
  Github,
  Linkedin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-violet-500/10 bg-[#050816] py-10 sm:py-12 px-6">

      {/* Animated Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">

        {/* Glow */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -40, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-0 left-0 w-[300px] h-[300px] bg-violet-600/10 blur-[120px] rounded-full"
        />

        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 50, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-fuchsia-500/10 blur-[120px] rounded-full"
        />

        {/* Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:70px_70px]" />
      </div>

      <div className="max-w-7xl mx-auto">

        {/* Top */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
          }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row items-center justify-between gap-10"
        >

          {/* Left */}
          <div className="text-center lg:text-left">
            <motion.h3
              animate={{
                opacity: [0.9, 1, 0.9],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="font-display text-3xl sm:text-4xl font-light"
              style={{
                background:
                  "linear-gradient(90deg,#ffffff,#c084fc,#e879f9,#ffffff)",
                backgroundSize: "300% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                animation: "shine 8s linear infinite",
              }}
            >
              Bademala Nikhil
            </motion.h3>

            <p className="mt-3 text-white/45 text-sm sm:text-base max-w-md leading-7">
              Passionate about building modern, scalable, and
              high-performance web applications with elegant UI/UX
              and optimized frontend architecture.
            </p>
          </div>

          {/* Center */}
          <div className="flex flex-wrap items-center justify-center gap-4">

            {/* Email */}
            <motion.a
              href={`mailto:${personal.email}`}
              whileHover={{
                y: -4,
                scale: 1.04,
              }}
              className="group flex items-center gap-3 px-5 py-3 rounded-2xl border border-violet-500/20 bg-violet-500/10 text-violet-200 backdrop-blur-xl hover:bg-violet-500/20 transition-all duration-300"
            >
              <Mail size={18} />

              <span className="text-sm">
                {personal.email}
              </span>
            </motion.a>

            {/* Github */}
            <motion.a
              href="#"
              whileHover={{
                y: -4,
                rotate: -3,
              }}
              className="w-12 h-12 rounded-2xl border border-violet-500/20 bg-violet-500/10 flex items-center justify-center text-violet-200 hover:bg-violet-500/20 transition-all duration-300"
            >
              <Github size={20} />
            </motion.a>

            {/* LinkedIn */}
            <motion.a
              href="#"
              whileHover={{
                y: -4,
                rotate: 3,
              }}
              className="w-12 h-12 rounded-2xl border border-violet-500/20 bg-violet-500/10 flex items-center justify-center text-violet-200 hover:bg-violet-500/20 transition-all duration-300"
            >
              <Linkedin size={20} />
            </motion.a>

          </div>

          {/* Right */}
          <motion.a
            href="#hero"
            whileHover={{
              y: -5,
              scale: 1.08,
            }}
            className="group flex items-center gap-2 px-5 py-3 rounded-2xl border border-violet-500/20 bg-white/[0.03] backdrop-blur-xl text-white/70 hover:text-violet-300 hover:border-violet-400/40 transition-all duration-300"
          >
            Back To Top

            <ArrowUp
              size={16}
              className="group-hover:-translate-y-1 transition-transform duration-300"
            />
          </motion.a>

        </motion.div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent my-10" />

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{
            delay: 0.3,
            duration: 1,
          }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-between gap-5 text-center"
        >

          {/* Copyright */}
          <div className="text-xs sm:text-sm text-white/30 tracking-wide">
            © 2025{" "}
            <span className="text-violet-300">
              Bademala Nikhil
            </span>
            . All rights reserved.
          </div>

          {/* Built With */}
          <motion.div
            whileHover={{
              scale: 1.04,
            }}
            className="flex items-center gap-2 text-xs sm:text-sm text-white/35"
          >
            Built with

            <motion.div
              animate={{
                scale: [1, 1.25, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
            >
              <Heart
                size={15}
                className="text-fuchsia-400 fill-fuchsia-400"
              />
            </motion.div>

          Using Frontend
          </motion.div>

          {/* Status */}
          <div className="text-xs sm:text-sm text-green-400/70 flex items-center gap-2">
            <motion.span
              animate={{
                opacity: [0.4, 1, 0.4],
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
              }}
              className="w-2 h-2 rounded-full bg-green-400"
            />

            Available For Work
          </div>

        </motion.div>

      </div>
    </footer>
  );
}