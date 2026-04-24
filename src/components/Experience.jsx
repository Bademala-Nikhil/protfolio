import { useScrollReveal } from '../hooks/useScrollReveal'
import { Briefcase, CheckCircle2 } from 'lucide-react'

const experience = [
  {
    id: 1,
    company: "Stackly",
    role: "Associate Software Engineer — Frontend",
    period: "Oct 3, 2025 — Present",
    duration: "Current",
    color: "from-accent via-indigo-500 to-purple-500",
    achievements: [
      "Developed modern and responsive UI using React, Vite, and Tailwind CSS.",
      "Improved performance using lazy loading, code splitting, and optimized rendering.",
      "Integrated REST APIs and ensured smooth frontend-backend communication.",
      "Built reusable and scalable components for consistent UI design.",
      "Enhanced user experience with animations and interactive elements.",
      "Debugged and fixed issues to improve application stability.",
      "Ensured cross-browser compatibility and mobile responsiveness."
    ],
    tech: ["React", "Vite", "Tailwind", "JavaScript", "REST APIs"]
  },

  {
    id: 2,
    company: "Healthcare Department",
    role: "Project Coordinator",
    period: "Jan 2025 — Dec 2025",
    duration: "Completed",
    color: "from-green-400 via-emerald-500 to-teal-500",
    achievements: [
      "Coordinated healthcare projects ensuring timely completion and goal alignment.",
      "Managed project tasks, timelines, and deliverables efficiently.",
      "Collaborated with teams to maintain smooth communication and workflow.",
      "Tracked project progress and maintained proper documentation.",
      "Assisted in planning, execution, and monitoring of project milestones.",
      "Improved process efficiency through organized coordination and reporting."
    ],
    tech: ["Project Coordination", "Planning", "Documentation", "Team Collaboration"]
  }
]

function TimelineItem({ job, index }) {
  const ref = useScrollReveal({ threshold: 0.15 })

  return (
    <div
      ref={ref}
      className="sr-hidden relative flex gap-5 sm:gap-6 pb-12 sm:pb-14 sr-left"
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      {/* Timeline Dot */}
      <div className="relative flex-shrink-0 mt-1">
        <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 
        ${job.duration === "Current" ? "border-green-400 shadow-[0_0_25px_rgba(34,197,94,0.6)]" : "border-accent/40"} 
        bg-dark-bg flex items-center justify-center`}>
          
          <div className={`w-2.5 h-2.5 rounded-full 
          ${job.duration === "Current" ? "bg-green-400 animate-ping" : "bg-accent animate-pulse"}`} />
        </div>

        {/* Vertical Line */}
        <div className="absolute top-9 sm:top-10 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-accent/40 to-transparent" />
      </div>

      {/* Card */}
      <div className="flex-1 group">
        <div className="p-5 sm:p-6 rounded-2xl border border-white/[0.05] bg-dark-surface/50 
        hover:border-accent/40 hover:bg-dark-surface/80 
        hover:shadow-[0_0_35px_rgba(99,102,241,0.3)] 
        transition-all duration-500 hover:-translate-y-1">

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Briefcase size={13} className="text-accent/70 group-hover:rotate-6 transition-transform duration-300" />
                <span className="font-mono-dm text-[10px] tracking-[0.2em] uppercase text-accent/60">
                  {job.company}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-white">{job.role}</h3>
            </div>

            <div className="flex flex-col items-start sm:items-end gap-1">
              <span className="px-3 py-1 rounded-full border border-accent/15 bg-accent/5 
              font-mono-dm text-[10px] tracking-widest text-white/40 uppercase whitespace-nowrap">
                {job.period}
              </span>

              {/* ACTIVE BADGE */}
              {job.duration === "Current" && (
                <span className="flex items-center gap-1 text-[10px] text-green-400 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Currently Working
                </span>
              )}
            </div>
          </div>

          {/* Achievements */}
          <ul className="space-y-2 sm:space-y-3">
            {job.achievements.map((ach, i) => (
              <li
                key={i}
                className="flex gap-2 sm:gap-3 text-[13px] sm:text-sm text-white/60 font-light leading-relaxed 
                group-hover:text-white/85 transition-all duration-300"
              >
                <CheckCircle2 size={14} className="text-accent/70 flex-shrink-0 mt-0.5" />
                {ach}
              </li>
            ))}
          </ul>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mt-4 sm:mt-5">
            {job.tech.map((tech, i) => (
              <span
                key={i}
                className="text-[10px] px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent/80 
                hover:bg-accent/20 hover:scale-105 transition-all duration-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Bottom Accent */}
          <div className={`mt-5 h-0.5 w-0 group-hover:w-full bg-gradient-to-r ${job.color} rounded-full transition-all duration-700`} />
        </div>
      </div>
    </div>
  )
}

export default function Experience() {
  const headRef = useScrollReveal()

  return (
    <section id="experience" className="py-20 sm:py-28 px-5 sm:px-6 max-w-4xl mx-auto">

      {/* Heading */}
      <div ref={headRef} className="sr-hidden mb-12 sm:mb-14">
        <p className="section-label-line font-mono-dm text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-accent mb-3">
          03 — Experience
        </p>

        <h2 className="font-display text-[clamp(1.8rem,5vw,3.5rem)] font-light tracking-tight leading-[1.1]">
          <span className="bg-gradient-to-r from-white to-white/40 bg-clip-text text-transparent">
            Professional
          </span>
          <br />
          <em className="italic text-accent">Experience</em>
        </h2>
      </div>

      {/* Timeline */}
      <div className="relative">
        {experience.map((job, i) => (
          <TimelineItem key={job.id} job={job} index={i} />
        ))}
      </div>

    </section>
  )
}