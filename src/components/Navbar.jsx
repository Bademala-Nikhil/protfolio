
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Download,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { navLinks } from "../data/portfolio";

const floatingParticles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 53 + 7) % 100}%`,
  duration: 5 + (i % 5) * 1.5,
  delay: (i % 7) * 0.4,
}));

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("hero");

  const shouldReduceMotion = useReducedMotion();
  const resumeLink = "/resume.pdf";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMobileOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);

  const entrance = shouldReduceMotion
    ? {}
    : {
        initial: { y: -35, opacity: 0 },
        animate: { y: 0, opacity: 1 },
        transition: {
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        },
      };

  return (
    <>
      <motion.nav
        {...entrance}
        className={`fixed top-0 inset-x-0 z-50 isolate overflow-hidden
          transition-all duration-500 ${
            scrolled
              ? "bg-[#080d19]/95 backdrop-blur-2xl border-b border-violet-400/15 shadow-[0_12px_45px_rgba(0,0,0,0.25)]"
              : "bg-[#080d19]/35 backdrop-blur-md border-b border-white/[0.04]"
          }`}
      >
        {/* ANIMATED BACKGROUND */}
        <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : {
                    x: ["-10%", "10%", "-10%"],
                    opacity: [0.15, 0.3, 0.15],
                  }
            }
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 left-[15%] w-72 h-40 rounded-full bg-violet-600/20 blur-[90px]"
          />

          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : {
                    x: ["10%", "-10%", "10%"],
                    opacity: [0.1, 0.25, 0.1],
                  }
            }
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 right-[10%] w-80 h-44 rounded-full bg-fuchsia-500/15 blur-[100px]"
          />

          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : { backgroundPosition: ["0px 0px", "40px 40px"] }
            }
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 opacity-[0.09]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(167,139,250,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,0.2) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
              maskImage: "linear-gradient(to bottom, black, transparent)",
            }}
          />

          {floatingParticles.map((particle) => (
            <motion.span
              key={particle.id}
              className="absolute w-1 h-1 rounded-full bg-violet-300/60"
              style={{ left: particle.left, top: particle.top }}
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      y: [0, -12, 0],
                      opacity: [0.15, 0.8, 0.15],
                      scale: [0.7, 1.3, 0.7],
                    }
              }
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* RESPONSIVE CONTAINER */}
        <div
          className="
            relative mx-auto flex w-full items-center justify-between
            gap-4
            h-[68px] sm:h-[72px] lg:h-[76px]
            px-4 sm:px-6 md:px-8
            lg:px-10 xl:px-12
            2xl:px-16 min-[1920px]:px-20
            max-w-[1920px]
            min-[1920px]:max-w-[2200px]
            min-[2560px]:max-w-[2400px]
          "
        >
          {/* LOGO */}
          <motion.a
            href="#hero"
            onClick={closeMenu}
            whileHover={shouldReduceMotion ? {} : { scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            className="relative flex shrink-0 items-center gap-2
              text-xl sm:text-2xl 2xl:text-[26px]
              font-extrabold tracking-tight text-white"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <span>
              Nikhil<span className="text-violet-400">.</span>
            </span>

            <motion.span
              animate={shouldReduceMotion ? {} : { rotate: [0, 15, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="text-violet-400"
            >
              <Sparkles size={15} />
            </motion.span>

            <motion.span
              className="absolute -bottom-1 left-0 h-[2px] rounded-full
                bg-gradient-to-r from-violet-400 to-fuchsia-400"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1, delay: 0.6 }}
            />
          </motion.a>

          {/* DESKTOP NAVIGATION */}
          <ul
            className="
              hidden lg:flex flex-1 min-w-0
              items-center justify-center
              gap-2 xl:gap-4
              2xl:gap-6
              min-[1920px]:gap-8
              min-[2560px]:gap-10
            "
          >
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1);

              return (
                <li key={link.href} className="relative shrink-0">
                  <motion.a
                    href={link.href}
                    whileHover={shouldReduceMotion ? {} : { y: -2 }}
                    className={`relative block whitespace-nowrap
                      px-1.5 py-3
                      text-[11px] xl:text-xs
                      2xl:text-sm
                      min-[1920px]:text-[15px]
                      min-[2560px]:text-base
                      font-semibold tracking-wide
                      transition-colors duration-300 ${
                        isActive
                          ? "text-white"
                          : "text-gray-400 hover:text-violet-200"
                      }`}
                  >
                    {link.label}

                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        className="absolute left-1.5 right-1.5 -bottom-[1px]
                          h-[2px] rounded-full
                          bg-gradient-to-r from-violet-400 to-fuchsia-400
                          shadow-[0_0_12px_rgba(167,139,250,0.8)]"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}
                  </motion.a>
                </li>
              );
            })}
          </ul>

          {/* DESKTOP RESUME BUTTON */}
          <div className="hidden lg:flex shrink-0 items-center">
            <motion.a
              href={resumeLink}
              download="Nikhil-Bademala-Resume.pdf"
              whileHover={shouldReduceMotion ? {} : { y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="
                group relative isolate flex items-center gap-2
                overflow-hidden whitespace-nowrap rounded-xl
                px-3 xl:px-4 2xl:px-5
                min-[1920px]:px-6
                py-2.5 2xl:py-3
                bg-violet-600 text-white
                text-[11px] xl:text-xs
                2xl:text-sm min-[2560px]:text-base
                font-bold
                border border-violet-400/40
                shadow-[0_5px_25px_rgba(124,58,237,0.25)]
                transition-shadow duration-300
                hover:shadow-[0_8px_35px_rgba(139,92,246,0.45)]
              "
            >
              <motion.span
                aria-hidden="true"
                animate={shouldReduceMotion ? {} : { x: ["-150%", "250%"] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatDelay: 2,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute inset-y-0 left-0
                  w-1/3 -skew-x-12 bg-white/20 blur-sm"
              />

              <Download size={16} />
              <span className="relative">Download Resume</span>
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300
                  group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </motion.a>
          </div>

          {/* MOBILE TOGGLE */}
          <motion.button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            whileTap={{ scale: 0.9 }}
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="
              lg:hidden relative z-10 flex h-10 w-10
              sm:h-11 sm:w-11 shrink-0 items-center justify-center
              rounded-xl border border-violet-400/20
              bg-white/[0.06] text-white
              transition-all duration-300
              hover:bg-violet-500/20 hover:border-violet-400/50
            "
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? "close" : "menu"}
                initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                transition={{ duration: 0.18 }}
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 z-40 bg-[#020617]/75 backdrop-blur-sm lg:hidden"
            />

            <motion.div
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="
                fixed top-[76px] left-3 right-3
                sm:left-6 sm:right-6 z-50 lg:hidden
                max-h-[calc(100dvh-100px)] overflow-y-auto
                rounded-2xl border border-violet-400/20
                bg-[#0b1220]/95 backdrop-blur-2xl
                shadow-[0_20px_80px_rgba(0,0,0,0.55)]
              "
            >
              <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
                <div className="absolute -top-20 -right-10 w-48 h-48 rounded-full bg-violet-600/20 blur-[70px]" />
                <div className="absolute -bottom-20 -left-10 w-48 h-48 rounded-full bg-fuchsia-600/10 blur-[70px]" />
              </div>

              <div className="relative flex flex-col p-4 sm:p-6">
                <div className="mb-3 flex items-center justify-between px-3">
                  <span className="text-xs uppercase tracking-[0.25em] font-bold text-violet-300">
                    Navigation
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
                </div>

                {navLinks.map((link, index) => {
                  const isActive = active === link.href.slice(1);

                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={closeMenu}
                      initial={shouldReduceMotion ? false : { opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: shouldReduceMotion ? 0 : index * 0.055,
                      }}
                      className={`flex items-center justify-between
                        rounded-xl border-b border-white/[0.05]
                        px-4 py-3.5 sm:py-4 text-sm font-semibold
                        transition-all duration-300 ${
                          isActive
                            ? "text-violet-300 bg-violet-500/10"
                            : "text-gray-300 hover:text-white hover:bg-white/[0.05]"
                        }`}
                    >
                      {link.label}

                      {isActive && (
                        <motion.span
                          layoutId="mobile-active-dot"
                          className="w-2 h-2 rounded-full bg-violet-400 shadow-[0_0_10px_#a78bfa]"
                        />
                      )}
                    </motion.a>
                  );
                })}

                <motion.a
                  href={resumeLink}
                  download="Nikhil-Bademala-Resume.pdf"
                  onClick={closeMenu}
                  whileTap={{ scale: 0.97 }}
                  className="
                    mt-5 flex w-full items-center justify-center gap-2
                    rounded-xl py-3.5
                    bg-gradient-to-r from-violet-600 to-fuchsia-600
                    text-sm font-bold text-white
                    shadow-[0_8px_25px_rgba(124,58,237,0.3)]
                    transition-all duration-300
                    hover:from-violet-500 hover:to-fuchsia-500
                  "
                >
                  <Download size={17} />
                  Download Resume
                  <ArrowUpRight size={16} />
                </motion.a>

                <p className="mt-4 text-center text-[11px] tracking-wider text-gray-500">
                  LET'S BUILD SOMETHING GREAT
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
