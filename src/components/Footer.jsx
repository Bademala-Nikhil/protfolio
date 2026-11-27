
import { motion, useReducedMotion } from "framer-motion";

import { personal } from "../data/portfolio";

import {
  Heart,
  Mail,
  ArrowUp,
  Github,
  Linkedin,
  Code2,
  Send,
  Sparkles,
} from "lucide-react";

export default function Footer() {
  const reduceMotion = useReducedMotion();

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      label: "GitHub",
      icon: Github,
      href: "https://github.com/repos",
    },
    {
      label: "LinkedIn",
      icon: Linkedin,
      href: "https://www.linkedin.com/in/bademala-nikhil-852162279",
    },
  ];

  const floatingIcons = [
    {
      Icon: Mail,
      position: "top-[18%] left-[10%]",
      delay: 0,
      duration: 7,
    },
    {
      Icon: Heart,
      position: "top-[25%] right-[13%]",
      delay: 1,
      duration: 9,
    },
    {
      Icon: Code2,
      position: "bottom-[25%] left-[20%]",
      delay: 2,
      duration: 8,
    },
    {
      Icon: Send,
      position: "bottom-[20%] right-[18%]",
      delay: 1.5,
      duration: 10,
    },
    {
      Icon: Sparkles,
      position: "top-[55%] left-[48%]",
      delay: 0.5,
      duration: 6,
    },
  ];

  return (
    <footer className="relative isolate overflow-hidden border-t border-violet-500/10 bg-[#050816]">

      {/* ==================================
          ANIMATED BACKGROUND
      ================================== */}

      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">

        {/* Purple glow */}

        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  x: [0, 100, 0],
                  y: [0, -50, 0],
                  scale: [1, 1.2, 1],
                }
          }
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-32 -left-32
          w-[280px] h-[280px]
          sm:w-[400px] sm:h-[400px]
          lg:w-[500px] lg:h-[500px]
          rounded-full bg-violet-600/15 blur-[120px]"
        />

        {/* Pink glow */}

        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  x: [0, -100, 0],
                  y: [0, 60, 0],
                  scale: [1, 1.15, 1],
                }
          }
          transition={{
            duration: 17,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 -right-32
          w-[280px] h-[280px]
          sm:w-[420px] sm:h-[420px]
          lg:w-[550px] lg:h-[550px]
          rounded-full bg-fuchsia-600/10 blur-[140px]"
        />

        {/* Center glow */}

        <div
          className="absolute top-1/2 left-1/2
          -translate-x-1/2 -translate-y-1/2
          w-[300px] h-[300px]
          sm:w-[500px] sm:h-[500px]
          rounded-full bg-purple-500/[0.06] blur-[150px]"
        />

        {/* Animated floating footer icons */}

        {floatingIcons.map(({ Icon, position, delay, duration }, i) => (
          <motion.div
            key={i}
            animate={
              reduceMotion
                ? {}
                : {
                    y: [0, -22, 0],
                    rotate: [0, 8, -8, 0],
                    opacity: [0.12, 0.35, 0.12],
                  }
            }
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`absolute ${position}
            text-violet-300/30`}
          >
            <Icon
              size={20 + (i % 3) * 5}
              strokeWidth={1.2}
            />
          </motion.div>
        ))}

        {/* Floating particles */}

        {[...Array(12)].map((_, i) => (
          <motion.span
            key={i}
            animate={
              reduceMotion
                ? {}
                : {
                    y: [0, -35, 0],
                    opacity: [0.1, 0.6, 0.1],
                    scale: [0.7, 1.3, 0.7],
                  }
            }
            transition={{
              duration: 4 + (i % 4) * 2,
              delay: i * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute w-1 h-1 rounded-full bg-fuchsia-300"
            style={{
              left: `${8 + (i * 17) % 85}%`,
              top: `${10 + (i * 23) % 80}%`,
            }}
          />
        ))}

        {/* Background grid */}

        <div
          className="absolute inset-0 opacity-40
          bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)]
          bg-[size:55px_55px]
          sm:bg-[size:70px_70px]"
        />

        {/* Bottom gradient */}

        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-violet-950/10 to-transparent" />

      </div>

      {/* ==================================
          MAIN CONTAINER
      ================================== */}

      <div
        className="
          w-full
          max-w-6xl
          2xl:max-w-[1600px]
          mx-auto
          px-5
          sm:px-6
          lg:px-8
          2xl:px-12
          pt-12
          sm:pt-16
          lg:pt-20
          pb-8
          sm:pb-10
        "
      >

        {/* ==================================
            TOP FOOTER CONTENT
        ================================== */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.2 }}
          className="
            grid
            grid-cols-1
            lg:grid-cols-[1.2fr_1fr_auto]
            items-center
            gap-9
            lg:gap-8
            xl:gap-12
          "
        >

          {/* LEFT - BRAND */}

          <div className="text-center lg:text-left min-w-0">

            <motion.h3
              animate={
                reduceMotion
                  ? {}
                  : { opacity: [0.85, 1, 0.85] }
              }
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="
                font-display
                text-3xl
                sm:text-4xl
                xl:text-5xl
                font-light
                tracking-tight
                inline-block
                bg-gradient-to-r
                from-white
                via-violet-300
                to-fuchsia-400
                bg-clip-text
                text-transparent
              "
            >
              Bademala Nikhil
            </motion.h3>

            <p
              className="
                mt-4
                mx-auto
                lg:mx-0
                max-w-md
                text-white/45
                text-sm
                sm:text-base
                leading-7
              "
            >
              Passionate about building modern, scalable, and
              high-performance web applications with elegant UI/UX
              and optimized frontend architecture.
            </p>

            {/* Decorative underline */}

            <div
              className="
                h-px
                w-20
                mx-auto
                lg:mx-0
                mt-5
                bg-gradient-to-r
                from-violet-500
                to-transparent
              "
            />

          </div>

          {/* CENTER - SOCIAL LINKS */}

          <div
            className="
              flex
              flex-col
              items-center
              justify-center
              gap-4
              min-w-0
            "
          >

            {/* Email */}

            <motion.a
              href={`mailto:${personal.email}`}
              whileHover={reduceMotion ? {} : { y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="
                w-full
                max-w-[340px]
                flex
                items-center
                justify-center
                gap-3
                px-4
                py-3.5
                rounded-2xl
                border
                border-violet-500/20
                bg-violet-500/10
                text-violet-200
                backdrop-blur-xl
                hover:bg-violet-500/20
                hover:border-violet-400/40
                transition-all
                duration-300
              "
            >
              <Mail size={18} className="shrink-0" />

              <span className="text-sm truncate">
                {personal.email}
              </span>
            </motion.a>

            {/* Social icons */}

            <div className="flex items-center justify-center gap-4">

              {socialLinks.map(({ label, icon: Icon, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  whileHover={
                    reduceMotion
                      ? {}
                      : { y: -5, scale: 1.08, rotate: label === "GitHub" ? -4 : 4 }
                  }
                  whileTap={{ scale: 0.94 }}
                  className="
                    w-12
                    h-12
                    rounded-2xl
                    border
                    border-violet-500/20
                    bg-violet-500/10
                    flex
                    items-center
                    justify-center
                    text-violet-200
                    hover:text-white
                    hover:bg-violet-500/25
                    hover:border-violet-400/50
                    hover:shadow-[0_0_25px_rgba(168,85,247,0.2)]
                    transition-all
                    duration-300
                  "
                >
                  <Icon size={21} />
                </motion.a>
              ))}

            </div>

          </div>

          {/* RIGHT - BACK TO TOP */}

          <div className="flex justify-center lg:justify-end">

            <motion.a
              href="#hero"
              whileHover={
                reduceMotion
                  ? {}
                  : { y: -5, scale: 1.06 }
              }
              whileTap={{ scale: 0.95 }}
              className="
                group
                inline-flex
                items-center
                gap-3
                px-5
                py-3.5
                rounded-2xl
                border
                border-violet-500/20
                bg-white/[0.03]
                backdrop-blur-xl
                text-white/70
                hover:text-violet-300
                hover:border-violet-400/40
                hover:bg-violet-500/10
                transition-all
                duration-300
                whitespace-nowrap
              "
            >
              <span className="text-sm font-medium">
                Back To Top
              </span>

              <ArrowUp
                size={17}
                className="
                  group-hover:-translate-y-1
                  transition-transform
                  duration-300
                "
              />
            </motion.a>

          </div>

        </motion.div>

        {/* ==================================
            DIVIDER
        ================================== */}

        <div
          className="
            h-px
            w-full
            my-10
            sm:my-12
            bg-gradient-to-r
            from-transparent
            via-violet-500/25
            to-transparent
          "
        />

        {/* ==================================
            BOTTOM FOOTER
        ================================== */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            items-center
            gap-5
            text-center
          "
        >

          {/* Copyright */}

          <div
            className="
              text-xs
              sm:text-sm
              text-white/30
              tracking-wide
              lg:text-left
              min-w-0
            "
          >
            © {currentYear}{" "}

            <span className="text-violet-300">
              Bademala Nikhil
            </span>

            . All rights reserved.
          </div>

          {/* Built with */}

          <motion.div
            whileHover={reduceMotion ? {} : { scale: 1.04 }}
            className="
              flex
              items-center
              justify-center
              gap-2
              text-xs
              sm:text-sm
              text-white/35
            "
          >
            Built with

            <motion.div
              animate={
                reduceMotion
                  ? {}
                  : { scale: [1, 1.25, 1] }
              }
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

            Using React & Tailwind CSS
          </motion.div>

          {/* Availability */}

          <div
            className="
              flex
              items-center
              justify-center
              lg:justify-end
              gap-2
              text-xs
              sm:text-sm
              text-green-400/70
            "
          >
            <motion.span
              animate={
                reduceMotion
                  ? {}
                  : {
                      opacity: [0.4, 1, 0.4],
                      scale: [1, 1.3, 1],
                    }
              }
              transition={{
                duration: 1.8,
                repeat: Infinity,
              }}
              className="
                w-2
                h-2
                rounded-full
                bg-green-400
                shrink-0
              "
            />

            {personal.available
              ? "Available For Work"
              : "Currently Working"}

          </div>

        </motion.div>

      </div>

    </footer>
  );
}
