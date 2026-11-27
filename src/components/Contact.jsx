
import { motion, useReducedMotion } from "framer-motion";

import { personal } from "../data/portfolio";

import {
  Mail,
  Phone,
  MapPin,
  Send,
  ArrowUpRight,
  MessageCircle,
  AtSign,
  MailOpen,
} from "lucide-react";

// ==========================================
// CONTACT BACKGROUND ANIMATION
// ==========================================

function ContactBackground({ reducedMotion }) {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

      {/* Violet ambient glow */}
      <motion.div
        animate={
          reducedMotion
            ? {}
            : {
                x: [0, 100, 0],
                y: [0, -60, 0],
                scale: [1, 1.2, 1],
              }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute -left-32 top-[5%]
          h-64 w-64 rounded-full
          bg-violet-500/15 blur-[100px]
          sm:h-[420px] sm:w-[420px]
          2xl:h-[600px] 2xl:w-[600px]
        "
      />

      {/* Pink ambient glow */}
      <motion.div
        animate={
          reducedMotion
            ? {}
            : {
                x: [0, -90, 0],
                y: [0, 80, 0],
                scale: [1, 1.15, 1],
              }
        }
        transition={{
          duration: 21,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute -right-32 bottom-0
          h-72 w-72 rounded-full
          bg-fuchsia-500/15 blur-[110px]
          sm:h-[460px] sm:w-[460px]
          2xl:h-[650px] 2xl:w-[650px]
        "
      />

      {/* Center glow */}
      <div className="
        absolute left-1/2 top-1/2
        h-[350px] w-[350px]
        -translate-x-1/2 -translate-y-1/2
        rounded-full bg-indigo-500/[0.07]
        blur-[130px]
        sm:h-[600px] sm:w-[600px]
        2xl:h-[900px] 2xl:w-[900px]
      " />

      {/* Floating email icon */}
      <motion.div
        animate={
          reducedMotion
            ? {}
            : {
                y: [0, -30, 0],
                rotate: [0, 8, 0],
                opacity: [0.15, 0.4, 0.15],
              }
        }
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute left-[12%] top-[22%]
          text-violet-300/30
        "
      >
        <Mail size={32} />
      </motion.div>

      {/* Floating message icon */}
      <motion.div
        animate={
          reducedMotion
            ? {}
            : {
                y: [0, 35, 0],
                x: [0, 15, 0],
                rotate: [0, -10, 0],
                opacity: [0.1, 0.35, 0.1],
              }
        }
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute right-[14%] top-[32%]
          text-fuchsia-300/30
        "
      >
        <MessageCircle size={38} />
      </motion.div>

      {/* Floating @ icon */}
      <motion.div
        animate={
          reducedMotion
            ? {}
            : {
                y: [0, -25, 0],
                rotate: [0, 15, 0],
                opacity: [0.1, 0.3, 0.1],
              }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute bottom-[22%] left-[28%]
          text-indigo-300/25
        "
      >
        <AtSign size={30} />
      </motion.div>

      {/* Floating mail open icon */}
      <motion.div
        animate={
          reducedMotion
            ? {}
            : {
                y: [0, 25, 0],
                rotate: [0, -8, 0],
                opacity: [0.1, 0.35, 0.1],
              }
        }
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute bottom-[18%] right-[25%]
          text-purple-300/25
        "
      >
        <MailOpen size={34} />
      </motion.div>

      {/* Animated particles */}
      {!reducedMotion && (
        <>
          <motion.div
            animate={{
              y: [0, -35, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
            }}
            className="
              absolute left-[18%] top-[45%]
              h-2 w-2 rounded-full
              bg-violet-300 blur-[2px]
            "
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
            className="
              absolute right-[18%] top-[65%]
              h-3 w-3 rounded-full
              bg-fuchsia-300 blur-[2px]
            "
          />

          {/* Rotating orbit */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 70,
              repeat: Infinity,
              ease: "linear",
            }}
            className="
              absolute -right-28 top-[12%]
              h-64 w-64 rounded-full
              border border-violet-400/[0.08]
              sm:h-[450px] sm:w-[450px]
              2xl:h-[650px] 2xl:w-[650px]
            "
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 85,
              repeat: Infinity,
              ease: "linear",
            }}
            className="
              absolute -left-28 bottom-[5%]
              h-56 w-56 rounded-full
              border border-fuchsia-400/[0.08]
              sm:h-[380px] sm:w-[380px]
              2xl:h-[550px] 2xl:w-[550px]
            "
          />
        </>
      )}

      {/* Background grid */}
      <div className="
        absolute inset-0 opacity-30
        bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)]
        bg-[size:45px_45px]
        sm:bg-[size:70px_70px]
        2xl:bg-[size:90px_90px]
      " />

      {/* Bottom fade */}
      <div className="
        absolute inset-x-0 bottom-0
        h-40 bg-gradient-to-t
        from-[#080711]/50 to-transparent
      " />
    </div>
  );
}

// ==========================================
// CONTACT INFORMATION CARD
// ==========================================

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
  index,
  reducedMotion,
}) {
  return (
    <motion.div
      initial={
        reducedMotion
          ? false
          : {
              opacity: 0,
              x: 55,
            }
      }
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.75,
        delay: reducedMotion ? 0 : index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        reducedMotion
          ? {}
          : {
              x: 6,
              y: -3,
            }
      }
      className="
        group flex min-w-0 items-center
        gap-4 rounded-2xl
        border border-violet-500/10
        bg-white/[0.025]
        p-4 backdrop-blur-xl
        transition-all duration-500
        hover:border-violet-400/35
        hover:bg-white/[0.045]
        hover:shadow-[0_0_35px_rgba(168,85,247,0.12)]
        sm:gap-5 sm:rounded-3xl sm:p-5
        lg:p-6
        2xl:gap-6 2xl:p-8
      "
    >

      {/* Icon */}
      <div className="
        flex h-12 w-12 shrink-0
        items-center justify-center
        rounded-xl border border-violet-500/20
        bg-violet-500/10
        text-violet-300
        shadow-[0_0_20px_rgba(168,85,247,0.12)]
        transition-all duration-500
        group-hover:border-fuchsia-400/30
        group-hover:bg-fuchsia-500/10
        group-hover:text-fuchsia-300
        sm:h-14 sm:w-14 sm:rounded-2xl
        2xl:h-16 2xl:w-16
      ">
        <Icon size={21} className="sm:h-6 sm:w-6" />
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">

        <p className="
          mb-1.5 font-mono
          text-[9px] uppercase
          tracking-[0.22em]
          text-violet-300/60
          sm:text-[10px]
          2xl:text-xs
        ">
          {label}
        </p>

        {href ? (
          <a
            href={href}
            className="
              block break-words
              text-sm font-medium
              leading-relaxed text-white/75
              transition-colors duration-300
              hover:text-violet-300
              sm:text-base
              lg:text-[15px]
              2xl:text-lg
            "
          >
            {value}
          </a>
        ) : (
          <p className="
            break-words
            text-sm font-medium
            leading-relaxed text-white/75
            sm:text-base
            lg:text-[15px]
            2xl:text-lg
          ">
            {value}
          </p>
        )}
      </div>

      {/* Arrow */}
      {href && (
        <ArrowUpRight
          size={18}
          className="
            shrink-0 text-white/20
            transition-all duration-300
            group-hover:-translate-y-1
            group-hover:translate-x-1
            group-hover:text-violet-300
          "
        />
      )}
    </motion.div>
  );
}

// ==========================================
// MAIN CONTACT SECTION
// ==========================================

export default function Contact() {
  const reducedMotion = useReducedMotion();

  const links = [
    {
      icon: Mail,
      label: "Email Address",
      value: personal.email,
      href: `mailto:${personal.email}`,
    },
    {
      icon: Phone,
      label: "Phone Number",
      value: personal.phone,
      href: `tel:${personal.phone}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: personal.location,
    },
  ];

  return (
    <section
      id="contact"
      className="
        relative isolate w-full overflow-hidden
        py-14 sm:py-20
        lg:py-24 2xl:py-32
        min-[2560px]:py-36
      "
    >

      {/* Animated background */}
      <ContactBackground reducedMotion={reducedMotion} />

      {/* SAME RESPONSIVE CONTAINER AS EXPERIENCE */}
      <div className="
        relative z-10 mx-auto
        w-full max-w-[1600px]
        px-6
        sm:px-8
        lg:px-10
        xl:px-10
        2xl:px-12
      ">

        {/* ================================= */}
        {/* HEADING */}
        {/* ================================= */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : {
                  opacity: 0,
                  y: 35,
                }
          }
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
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            mb-9
            sm:mb-12
            lg:mb-16
            2xl:mb-20
          "
        >

          <motion.p
            className="
              mb-4 flex items-center gap-3
              font-mono text-[10px]
              uppercase tracking-[0.28em]
              text-violet-300/80
              sm:text-xs sm:tracking-[0.35em]
            "
          >
            <span className="
              h-px w-7 bg-violet-400
              sm:w-10
            " />
            06 — Contact
          </motion.p>

          <h2 className="
            max-w-5xl
            text-[clamp(2.4rem,6vw,5.5rem)]
            font-light leading-[1.08]
            tracking-tight
            2xl:text-[6.5rem]
            min-[2560px]:max-w-[1400px]
            min-[2560px]:text-[7.5rem]
          ">
            <span className="text-white">
              Let's Connect
            </span>

            <br />

            <span className="
              bg-gradient-to-r
              from-violet-200
              via-fuchsia-400
              to-indigo-300
              bg-clip-text
              italic text-transparent
            ">
              Together.
            </span>
          </h2>

          <p className="
            mt-5 max-w-3xl
            text-[13px] leading-7
            text-white/50
            sm:mt-6 sm:text-base sm:leading-8
            2xl:max-w-5xl 2xl:text-lg
            min-[2560px]:text-xl
          ">
            Open to exciting opportunities, collaborations,
            and innovative projects focused on modern
            applications, responsive UI/UX, and scalable
            software solutions.
          </p>
        </motion.div>

        {/* ================================= */}
        {/* MAIN CONTACT CONTENT */}
        {/* ================================= */}

        <div className="
          grid grid-cols-1
          items-start gap-9
          md:gap-12
          lg:grid-cols-2
          lg:gap-12
          xl:gap-16
          2xl:gap-24
        ">

          {/* LEFT CONTENT */}

          <motion.div
            initial={
              reducedMotion
                ? false
                : {
                    opacity: 0,
                    x: -60,
                  }
            }
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              flex min-w-0
              flex-col items-start
              gap-6 sm:gap-8
              lg:sticky lg:top-28
              2xl:gap-10
            "
          >

            {/* Availability */}
            <div className="
              inline-flex items-center gap-3
              rounded-full border
              border-emerald-400/20
              bg-emerald-400/[0.08]
              px-4 py-3
              font-mono text-[9px]
              uppercase tracking-[0.2em]
              text-emerald-300
              backdrop-blur-xl
              sm:px-5 sm:text-[10px]
              2xl:text-xs
            ">
              <motion.span
                animate={
                  reducedMotion
                    ? {}
                    : {
                        scale: [1, 1.4, 1],
                        opacity: [0.5, 1, 0.5],
                      }
                }
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="
                  h-2 w-2 shrink-0
                  rounded-full bg-emerald-400
                "
              />
              Open To New Opportunities
            </div>

            {/* Description */}
            <p className="
              max-w-2xl
              text-[14px] font-light
              leading-8 text-white/60
              sm:text-base sm:leading-9
              lg:text-[15px]
              2xl:text-lg 2xl:leading-10
            ">
              Whether you are looking for a dedicated
              frontend developer, Java backend engineer,
              or full-stack collaborator, I'd love to
              connect and build impactful digital
              experiences together.
            </p>

            {/* Contact CTA */}
            <motion.a
              href={`mailto:${personal.email}`}
              whileHover={
                reducedMotion
                  ? {}
                  : {
                      scale: 1.04,
                      y: -4,
                    }
              }
              whileTap={{
                scale: 0.97,
              }}
              className="
                group relative
                inline-flex items-center
                gap-3 overflow-hidden
                rounded-xl
                bg-gradient-to-r
                from-violet-600
                via-fuchsia-600
                to-violet-500
                px-6 py-4
                text-sm font-medium
                tracking-wide text-white
                shadow-[0_10px_40px_rgba(168,85,247,0.15)]
                transition-shadow duration-500
                hover:shadow-[0_15px_50px_rgba(168,85,247,0.3)]
                sm:rounded-2xl sm:px-8
                sm:py-5 sm:text-base
                2xl:px-10 2xl:py-6
                2xl:text-lg
              "
            >
              <div className="
                absolute inset-0
                bg-white/10 opacity-0
                transition-opacity duration-300
                group-hover:opacity-100
              " />

              <span className="
                relative z-10 flex
                items-center gap-3
              ">
                <Send size={18} />

                Send an Email

                <ArrowUpRight
                  size={17}
                  className="
                    transition-transform duration-300
                    group-hover:-translate-y-1
                    group-hover:translate-x-1
                  "
                />
              </span>
            </motion.a>

            {/* Decorative message */}
            <div className="
              flex items-center gap-3
              border-t border-white/[0.07]
              pt-5 text-xs
              text-white/30
              sm:pt-7 sm:text-sm
              2xl:pt-9
            ">
              <MessageCircle
                size={17}
                className="shrink-0 text-violet-400/70"
              />

              Let's create something meaningful.
            </div>
          </motion.div>

          {/* RIGHT CONTACT CARDS */}

          <div className="
            flex min-w-0
            flex-col gap-4
            sm:gap-5
            2xl:gap-6
          ">

            {links.map((item, index) => (
              <ContactCard
                key={item.label}
                {...item}
                index={index}
                reducedMotion={reducedMotion}
              />
            ))}

            {/* Additional decorative card */}
            <motion.div
              initial={
                reducedMotion
                  ? false
                  : {
                      opacity: 0,
                      x: 55,
                    }
              }
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: reducedMotion ? 0 : 0.4,
              }}
              className="
                relative overflow-hidden
                rounded-2xl
                border border-fuchsia-400/10
                bg-gradient-to-br
                from-violet-500/[0.08]
                to-fuchsia-500/[0.04]
                p-5
                sm:rounded-3xl sm:p-7
                2xl:p-9
              "
            >
              <div className="
                absolute -right-12 -top-12
                h-36 w-36 rounded-full
                bg-fuchsia-500/10 blur-3xl
              " />

              <div className="
                relative z-10 flex
                items-center gap-4
              ">
                <div className="
                  flex h-11 w-11 shrink-0
                  items-center justify-center
                  rounded-xl
                  border border-fuchsia-400/20
                  bg-fuchsia-500/10
                  text-fuchsia-300
                  sm:h-14 sm:w-14
                  sm:rounded-2xl
                ">
                  <MessageCircle size={23} />
                </div>

                <div className="min-w-0">
                  <h3 className="
                    text-sm font-semibold
                    text-white/90
                    sm:text-base
                    2xl:text-lg
                  ">
                    Have a project in mind?
                  </h3>

                  <p className="
                    mt-1 text-xs
                    leading-relaxed
                    text-white/40
                    sm:text-sm
                  ">
                    Let's discuss your next idea.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
}
