const STATS = [
  { value: '100K+',  label: 'Prompts detected',         sub: 'and counting' },
  { value: '5,200+', label: 'AI tools monitored',       sub: 'across all categories' },
  { value: '<50ms',  label: 'Detection latency',         sub: 'inline, in production' },
  { value: '97%',    label: 'Threat neutralisation',     sub: 'real-time coverage' },
  { value: '20+',    label: 'Policy templates',          sub: 'ready to deploy' },
  { value: '99%',    label: 'Sensitive data coverage',   sub: 'PII, PHI, IP' },
]

const TESTIMONIALS = [
  {
    quote:
      'LangProtect gave us peace of mind by blocking prompt injections and sensitive data leaks before they touched our database. A firewall purpose-built for AI.',
    author:  'Emily Carter',
    role:    'Chief Information Security Officer',
    company: 'Meditech Systems (US)',
  },
  {
    quote:
      "We were concerned about PHI exposure when deploying AI assistants. LangProtect's PII scanner ensured zero leaks, keeping us HIPAA and NABH compliant.",
    author:  'Ravi Menon',
    role:    'CIO',
    company: 'Aarav Hospitals (India)',
  },
  {
    quote:
      'We integrated LangProtect in under a week. Our AI workflows are faster, more compliant, and safe from data exfiltration attempts.',
    author:  'Shashank Tripathi',
    role:    'Solutions Architect',
    company: 'QL',
  },
]

export default function Stats() {
  return (
    <section id="stats" className="py-28 px-6 relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-teal/15 to-transparent" />

      <div className="mx-auto max-w-7xl">
        {/* Stats grid */}
        <div className="text-center mb-16">
          <p className="text-teal text-xs font-semibold uppercase tracking-widest mb-3">
            By the numbers
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
            Results that speak
            <br />
            <span className="text-gradient-teal">for themselves</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mb-24">
          {STATS.map(({ value, label, sub }) => (
            <div
              key={label}
              className="rounded-2xl bg-[#071A2B] border border-[#2DD4BF18] p-7 text-center hover:border-teal/30 transition-colors duration-300"
            >
              <div className="font-display text-4xl font-bold text-gradient-teal mb-1">
                {value}
              </div>
              <div className="text-snow text-sm font-medium mb-0.5">{label}</div>
              <div className="text-mist text-xs">{sub}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="text-center mb-12">
          <h3 className="font-display text-3xl font-bold">
            What security teams say
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(({ quote, author, role, company }) => (
            <div
              key={author}
              className="rounded-2xl bg-[#071A2B] border border-[#2DD4BF18] p-7 flex flex-col gap-5"
            >
              {/* Stars */}
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-snow/85 text-sm leading-relaxed flex-1">
                &ldquo;{quote}&rdquo;
              </p>

              <div className="border-t border-[#2DD4BF10] pt-4">
                <div className="font-semibold text-sm text-snow">{author}</div>
                <div className="text-mist text-xs mt-0.5">{role}</div>
                <div className="text-teal text-xs">{company}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
