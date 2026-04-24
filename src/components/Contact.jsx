import { motion } from "framer-motion";

import { useScrollReveal } from "../hooks/useScrollReveal";
import { personal } from "../data/portfolio";

import {
  Mail,
  Phone,
  MapPin,
  Building2,
  Send,
  ArrowUpRight,
} from "lucide-react";

export default function Contact() {
  const headRef = useScrollReveal();
  const leftRef = useScrollReveal();
  const rightRef = useScrollReveal();

  const links = [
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
    {
      icon: MapPin,
      label: "Location",
      value: personal.location,
    },
    {
      icon: Building2,
      label: "Company",
      value: `${personal.company} — ${personal.title}`,
    },
  ];

  return (
    <section
      id="contact"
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
            06 — Contact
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
            Let’s Build Something Great
          </motion.h2>

          <p className="max-w-3xl mt-6 text-white/55 text-sm sm:text-base leading-8">
            Open to exciting opportunities, collaborations, and
            innovative projects focused on scalable applications,
            modern UI/UX, and high-performance systems.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Left */}
          <motion.div
            ref={leftRef}
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1,
            }}
            viewport={{ once: true }}
            className="space-y-8"
          >

            {/* Status */}
            <motion.div
              whileHover={{
                scale: 1.04,
              }}
              className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-green-400/20 bg-green-400/10 text-green-400 text-[11px] uppercase tracking-[0.25em] font-medium backdrop-blur-xl"
            >
              <motion.span
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="w-2 h-2 rounded-full bg-green-400"
              />
              Open To New Opportunities
            </motion.div>

            {/* Text */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{
                delay: 0.3,
              }}
              className="text-white/60 text-[15px] sm:text-base leading-9"
            >
              Whether you need a dedicated frontend developer,
              Java backend engineer, or full-stack collaborator —
              I’d love to connect and build impactful digital
              experiences together.
            </motion.p>

            {/* Button */}
            <motion.a
              href={`mailto:${personal.email}`}
              whileHover={{
                scale: 1.04,
                y: -4,
                boxShadow:
                  "0px 0px 40px rgba(168,85,247,0.35)",
              }}
              whileTap={{
                scale: 0.96,
              }}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl px-8 py-4 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-violet-500 text-white font-medium tracking-wide"
            >
              {/* Hover overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 bg-white/10" />

              <span className="relative z-10 flex items-center gap-3">
                <motion.div
                  whileHover={{
                    rotate: -10,
                  }}
                >
                  <Send size={18} />
                </motion.div>

                Send an Email

                <ArrowUpRight
                  size={16}
                  className="opacity-70 group-hover:translate-x-1 group-hover:-translate-y-1 transition duration-300"
                />
              </span>
            </motion.a>
          </motion.div>

          {/* Right */}
          <motion.div
            ref={rightRef}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1,
            }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            {links.map(({ icon: Icon, label, value, href }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: i * 0.1,
                }}
                whileHover={{
                  x: 8,
                  y: -3,
                }}
                className="group flex items-center gap-5 p-6 rounded-3xl border border-violet-500/10 bg-white/[0.03] backdrop-blur-xl hover:border-violet-400/40 transition-all duration-500 hover:shadow-[0_0_35px_rgba(168,85,247,0.2)]"
              >

                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-300 shadow-[0_0_20px_rgba(168,85,247,0.15)]">
                  <Icon size={22} />
                </div>

                {/* Content */}
                <div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-violet-300/60 mb-2">
                    {label}
                  </p>

                  {href ? (
                    <a
                      href={href}
                      className="text-white/70 hover:text-violet-300 transition-all duration-300 text-sm sm:text-base"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-white/70 text-sm sm:text-base">
                      {value}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}