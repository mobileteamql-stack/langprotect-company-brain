import { Users, Cpu, Bot, ChevronRight } from 'lucide-react'

const PRODUCTS = [
  {
    icon:        Users,
    tag:         'For Employees',
    name:        'Guardia',
    tagline:     'Govern what your team does with AI',
    features: [
      'Full visibility into unsanctioned AI tools and browser extensions',
      'Prevent sensitive file uploads to ChatGPT, Gemini, Notion AI',
      'Automate usage policy enforcement per team or role',
      'Audit-ready interaction logs and incident timeline',
    ],
    cta:         'Explore Guardia',
    href:        '#',
    accent:      'teal',
    accentHex:   '#2DD4BF',
  },
  {
    icon:        Cpu,
    tag:         'For AI Applications',
    name:        'Armor',
    tagline:     'Harden your LLM-powered products',
    features: [
      'Real-time prompt injection and jailbreak interception',
      'Automatic PII/PHI scrubbing before reaching the model',
      'RAG poisoning detection and access-level data validation',
      'Agent guardrails to control which tools an agent may call',
    ],
    cta:         'Explore Armor',
    href:        '#',
    accent:      'cyan',
    accentHex:   '#67E8F9',
  },
  {
    icon:        Bot,
    tag:         'For Agents & MCP',
    name:        'Vector',
    tagline:     'A control plane for autonomous AI workflows',
    features: [
      'Policy enforcement across MCP tool access in real time',
      'Monitor, validate, and govern agentic actions before execution',
      'Prevent agents from exfiltrating data or calling blocked endpoints',
      'Full audit log of every tool call and system action taken',
    ],
    cta:         'Explore Vector',
    href:        '#',
    accent:      'amber',
    accentHex:   '#F59E0B',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-28 px-6 relative">
      {/* Subtle section divider glow */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-teal/20 to-transparent" />

      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-teal text-xs font-semibold uppercase tracking-widest mb-3">
            Three products
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
            One platform for every
            <br />
            <span className="text-gradient-teal">AI security surface</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PRODUCTS.map(({ icon: Icon, tag, name, tagline, features, cta, href, accentHex }) => (
            <div
              key={name}
              className="group rounded-2xl border border-[#2DD4BF18] bg-[#071A2B] p-7 flex flex-col gap-6 hover:border-[#2DD4BF40] transition-all duration-300"
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${accentHex}15` }}
                >
                  <Icon size={24} strokeWidth={1.5} style={{ color: accentHex }} />
                </div>
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{ color: accentHex, backgroundColor: `${accentHex}18` }}
                >
                  {tag}
                </span>
              </div>

              {/* Name + tagline */}
              <div>
                <h3
                  className="font-display text-2xl font-bold mb-1"
                  style={{ color: accentHex }}
                >
                  {name}
                </h3>
                <p className="text-snow text-sm font-medium">{tagline}</p>
              </div>

              {/* Feature list */}
              <ul className="flex-1 space-y-3">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-mist">
                    <span
                      className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: accentHex }}
                    />
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={href}
                className="group/link inline-flex items-center gap-1.5 text-sm font-semibold transition-colors duration-200"
                style={{ color: accentHex }}
              >
                {cta}
                <ChevronRight
                  size={15}
                  className="group-hover/link:translate-x-0.5 transition-transform"
                />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
