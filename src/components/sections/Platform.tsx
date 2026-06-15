import { Eye, ShieldCheck, BookOpen } from 'lucide-react'

const PILLARS = [
  {
    icon:        Eye,
    label:       'Visibility',
    heading:     'See every AI move across your org',
    description:
      'Gain complete, real-time insight into every model, agent, and conversation. Uncover shadow AI, map usage by team, and eliminate blind spots before they become breaches.',
    color:       'text-cyan',
    border:      'border-cyan/20',
    bg:          'bg-cyan/5',
    stat:        '5,200+',
    statLabel:   'AI tools monitored',
  },
  {
    icon:        ShieldCheck,
    label:       'Protection',
    heading:     'Stop attacks before they touch your LLMs',
    description:
      'Intercept prompt injections, jailbreaks, PII exposure, and toxic outputs in real time. Add agent guardrails that control tool calls and secure RAG from poisoning.',
    color:       'text-teal',
    border:      'border-teal/25',
    bg:          'bg-teal/5',
    stat:        '<50ms',
    statLabel:   'detection latency',
  },
  {
    icon:        BookOpen,
    label:       'Governance',
    heading:     'Enforce AI policy at enterprise scale',
    description:
      'Define, deploy, and audit AI usage policies across every team and workflow. Maintain complete interaction logs for compliance, forensics, and audit-ready reporting.',
    color:       'text-amber',
    border:      'border-amber/20',
    bg:          'bg-amber/5',
    stat:        '97%',
    statLabel:   'threat neutralisation',
  },
]

export default function Platform() {
  return (
    <section id="platform" className="py-28 px-6 relative">
      {/* Section label */}
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-teal text-xs font-semibold uppercase tracking-widest mb-3">
            One platform
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
            Enterprise-grade security
            <br />
            <span className="text-gradient-teal">for every AI interaction</span>
          </h2>
          <p className="mt-5 text-mist text-lg max-w-xl mx-auto">
            Three interlocking layers that work together so your AI adoption
            never outpaces your security posture.
          </p>
        </div>

        {/* Pillar cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {PILLARS.map(({ icon: Icon, label, heading, description, color, border, bg, stat, statLabel }) => (
            <div
              key={label}
              className={`relative rounded-2xl border ${border} card-surface p-7 flex flex-col gap-5 hover:scale-[1.02] transition-transform duration-300`}
            >
              {/* Scan overlay */}
              <div className="scan-line rounded-2xl" />

              {/* Icon badge */}
              <div className={`inline-flex w-11 h-11 rounded-xl ${bg} items-center justify-center ${color}`}>
                <Icon size={22} strokeWidth={1.5} />
              </div>

              {/* Eyebrow */}
              <span className={`text-xs font-semibold uppercase tracking-widest ${color}`}>
                {label}
              </span>

              <h3 className="font-display text-xl font-semibold text-snow leading-snug">
                {heading}
              </h3>

              <p className="text-mist text-sm leading-relaxed flex-1">
                {description}
              </p>

              {/* Stat */}
              <div className="border-t border-[#2DD4BF12] pt-5 mt-1">
                <span className={`font-display text-3xl font-bold ${color}`}>{stat}</span>
                <span className="ml-2 text-mist text-xs">{statLabel}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
