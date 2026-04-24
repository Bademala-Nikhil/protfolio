import { useRef, useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { projects } from '../data/portfolio'
import { ExternalLink, Code2 } from 'lucide-react'

function TiltCard({ project, index }) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const revealRef = useScrollReveal({ threshold: 0.1 })

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: y * 12, y: -x * 12 })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
    setHovered(false)
  }

  return (
    <div
      ref={(el) => { cardRef.current = el; revealRef.current = el }}
      className="sr-scale sr-item"
      style={{ transitionDelay: `${index * 100}ms` }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="relative h-full p-6 rounded-2xl border border-white/[0.05] overflow-hidden cursor-default transition-all duration-300"
        style={{
          transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          background: `linear-gradient(135deg, rgba(28,28,36,0.9), rgba(24,24,31,0.95))`,
          boxShadow: hovered ? `0 25px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(168,85,247,0.2), 0 0 40px ${project.accent}22` : 'none',
        }}
      >
        {/* Gradient bg blob */}
        <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-60`} />

        {/* Shine effect */}
        {hovered && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${50 + tilt.y * 2}% ${50 - tilt.x * 2}%, rgba(168,85,247,0.12) 0%, transparent 60%)`,
            }}
          />
        )}

        <div className="relative z-10 flex flex-col h-full gap-4">
          {/* Top row */}
          <div className="flex items-start justify-between">
            <div
              className="w-11 h-11 rounded-xl border border-accent/15 flex items-center justify-center text-xl"
              style={{ background: `${project.accent}15` }}
            >
              {project.icon}
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono-dm text-[9px] tracking-[0.2em] uppercase px-2 py-0.5 rounded-full border border-accent/15 text-accent/50">
                {project.type}
              </span>
              <span className="font-mono-dm text-[9px] text-white/20">{project.year}</span>
            </div>
          </div>

          {/* Name */}
          <h3 className="text-base font-semibold text-white leading-snug">{project.name}</h3>

          {/* Description */}
          <p className="text-sm text-white/40 font-light leading-relaxed flex-1">{project.description}</p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tech.map((t) => (
              <span
                key={t}
                className="font-mono-dm text-[10px] px-2 py-0.5 rounded bg-white/5 text-white/30 border border-white/5"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Bottom line */}
          <div
            className="h-px w-0 group-hover:w-full transition-all duration-700 rounded-full"
            style={{
              background: `linear-gradient(90deg, ${project.accent}, transparent)`,
              width: hovered ? '100%' : '0%',
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const headRef = useScrollReveal()
  const gridRef = useRef(null)

  return (
    <section id="projects" className="py-28 bg-dark-bg2">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={headRef} className="sr-hidden mb-14">
          <p className="section-label-line font-mono-dm text-[11px] tracking-[0.25em] uppercase text-accent mb-3">04 — Projects</p>
          <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-light tracking-tight leading-[1.1] text-white">
            Things I've<br />
            <em className="italic text-accent">Built</em>
          </h2>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <TiltCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
