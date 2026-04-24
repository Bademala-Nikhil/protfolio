import { useScrollReveal } from '../hooks/useScrollReveal'
import { education, certifications } from '../data/portfolio'
import { GraduationCap, Award } from 'lucide-react'

export default function Education() {
  const headRef = useScrollReveal()

  return (
    <section id="education" className="py-28 px-6 max-w-6xl mx-auto">
      <div ref={headRef} className="sr-hidden mb-14">
        <p className="section-label-line font-mono-dm text-[11px] tracking-[0.25em] uppercase text-accent mb-3">05 — Education</p>
        <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-light tracking-tight leading-[1.1] text-white">
          Academic<br />
          <em className="italic text-accent">Background</em>
        </h2>
      </div>

      {/* Education cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
        {education.map((edu, i) => {
          const ref = useScrollReveal({ threshold: 0.1 })
          return (
            <div
              key={edu.degree}
              ref={ref}
              className="sr-scale group p-6 rounded-2xl border border-white/[0.05] bg-dark-surface/50 hover:border-accent/25 hover:bg-dark-surface/80 transition-all duration-400 hover:-translate-y-2"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="text-3xl mb-4">{edu.icon}</div>
              <div className="font-mono-dm text-[10px] tracking-[0.2em] uppercase text-accent/60 mb-2">{edu.year}</div>
              <h3 className="text-sm font-semibold text-white mb-2 leading-snug">{edu.degree}</h3>
              <p className="text-xs text-white/35 mb-4 leading-relaxed">{edu.college}, {edu.location}</p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/15 bg-accent/5">
                <GraduationCap size={11} className="text-accent" />
                <span className="font-mono-dm text-[11px] font-semibold text-accent">{edu.grade}</span>
              </div>
              {/* Hover glow */}
              <div className="mt-4 h-px w-0 group-hover:w-full bg-gradient-to-r from-accent to-transparent rounded-full transition-all duration-700" />
            </div>
          )
        })}
      </div>

      {/* Certifications */}
      <div>
        <h3 className="font-mono-dm text-[11px] tracking-[0.25em] uppercase text-white/30 mb-5 flex items-center gap-3">
          <Award size={13} className="text-accent" />
          Certifications
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {certifications.map((cert, i) => {
            const ref = useScrollReveal()
            return (
              <div
                key={cert.name}
                ref={ref}
                className="sr-left group flex items-center gap-4 p-5 rounded-2xl border border-white/[0.05] bg-dark-surface/40 hover:border-accent/25 hover:bg-dark-surface/70 transition-all duration-300 hover:translate-x-1"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.color} border border-white/5 flex items-center justify-center text-2xl flex-shrink-0`}>
                  {cert.icon}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white group-hover:text-accent/90 transition-colors">{cert.name}</div>
                  <div className="text-xs text-white/30 mt-0.5">{cert.issuer}</div>
                </div>
                <div className="ml-auto">
                  <div className="w-6 h-6 rounded-full border border-accent/15 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
