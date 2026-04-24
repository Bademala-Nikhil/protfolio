import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../data/portfolio";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks.map((l) => l.href.slice(1));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActive(e.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -40% 0px",
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 1,
          ease: "easeOut",
        }}
        className={`fixed top-0 left-0 right-0 z-50 h-20 px-6 md:px-12 flex items-center justify-between transition-all duration-500 ${
          scrolled
            ? "bg-[#030712]/85 backdrop-blur-2xl border-b border-violet-500/10 shadow-[0_10px_40px_rgba(139,92,246,0.15)]"
            : "bg-transparent"
        }`}
      >
        {/* LOGO */}
        <motion.a
          href="#hero"
          whileHover={{
            scale: 1.08,
            rotate: -2,
          }}
          transition={{ type: "spring", stiffness: 300 }}
          className="relative text-3xl font-black tracking-wide text-white"
          style={{
            fontFamily: "'Playfair Display', serif",
          }}
        >
          <span className="bg-gradient-to-r from-white via-violet-300 to-fuchsia-500 bg-clip-text text-transparent">
            Nikhil
          </span>

          <motion.span
            animate={{
              opacity: [0.4, 1, 0.4],
              scale: [1, 1.4, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="text-fuchsia-500"
          >
            
          </motion.span>
        </motion.a>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link, index) => (
            <motion.li
              key={link.href}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.08,
              }}
            >
              <a
                href={link.href}
                className={`relative text-[12px] font-semibold tracking-[3px] uppercase transition-all duration-300 group ${
                  active === link.href.slice(1)
                    ? "text-white"
                    : "text-white/40 hover:text-white"
                }`}
                style={{
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                <span className="relative z-10">{link.label}</span>

                {/* GLOW HOVER */}
                <span className="absolute inset-0 bg-violet-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-full" />

                {/* UNDERLINE */}
                <motion.span
                  layoutId="navbar-active"
                  className={`absolute -bottom-2 left-0 h-[2px] rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-300 ${
                    active === link.href.slice(1)
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />

                {/* TOP DOT */}
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-fuchsia-500 opacity-0 group-hover:opacity-100 transition-all duration-300" />
              </a>
            </motion.li>
          ))}
        </ul>

        {/* MOBILE BUTTON */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{
            rotate: 90,
            borderColor: "#a855f7",
          }}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden w-11 h-11 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center text-white"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </motion.button>
      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: -30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -30,
            }}
            transition={{
              duration: 0.4,
            }}
            className="fixed top-20 left-4 right-4 z-40 md:hidden overflow-hidden rounded-3xl border border-violet-500/20 bg-[#070b18]/95 backdrop-blur-2xl shadow-[0_20px_80px_rgba(139,92,246,0.25)]"
          >
            {/* BACKGROUND GLOW */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-0 left-0 w-40 h-40 bg-violet-600/20 blur-3xl rounded-full" />
              <div className="absolute bottom-0 right-0 w-40 h-40 bg-fuchsia-600/20 blur-3xl rounded-full" />
            </div>

            <div className="relative flex flex-col py-5">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{
                    opacity: 0,
                    x: -30,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    delay: index * 0.08,
                  }}
                  whileHover={{
                    x: 10,
                    backgroundColor: "rgba(255,255,255,0.04)",
                  }}
                  className="group relative px-8 py-4 text-sm font-semibold uppercase tracking-[3px] text-white/60 hover:text-white transition-all duration-300"
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                  }}
                >
                  <span className="relative z-10">{link.label}</span>

                  <span className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-violet-500 to-fuchsia-500 scale-y-0 group-hover:scale-y-100 transition-all duration-300 origin-top rounded-full" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}