import { Send, ScanSearch, ShieldCheck, FileBarChart } from 'lucide-react'

const STEPS = [
  {
    num:         '01',
    icon:        Send,
    title:       'Prompt enters the system',
    description:
      'A user prompt, agent action, or API call is sent to any AI model or tool in your stack.',
  },
  {
    num:         '02',
    icon:        ScanSearch,
    title:       'LangProtect intercepts',
    description:
      'The request is routed through the LangProtect firewall in under 50ms — no change to your architecture required.',
  },
  {
    num:         '03',
    icon:        ShieldCheck,
    title:       'Policy engine evaluates',
    description:
      'Checks for prompt injection, PII/PHI, toxicity, jailbreak patterns, and policy violations simultaneously.',
  },
  {
    num:         '04',
    icon:        FileBarChart,
    title:       'Action + log',
    description:
      'Safe requests pass through instantly. Threats are blocked, redacted, or flagged — and every decision is logged for audit.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 px-6 relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-teal/15 to-transparent" />

      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-teal text-xs font-semibold uppercase tracking-widest mb-3">
            How it works
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
            Security in the path,
            <br />
            <span className="text-gradient-teal">not bolted on after</span>
          </h2>
          <p className="mt-5 text-mist text-lg max-w-xl mx-auto">
            LangProtect sits inline between your users, apps, and AI models —
            evaluating every interaction before it lands.
          </p>
        </div>

        {/* Step flow */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector line (desktop only) */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-teal/30 via-teal/10 to-teal/30" />

          {STEPS.map(({ num, icon: Icon, title, description }) => (
            <div
              key={num}
              className="relative flex flex-col items-center text-center gap-4 p-6 rounded-2xl bg-[#071A2B] border border-[#2DD4BF18] hover:border-teal/30 transition-all duration-300"
            >
              {/* Step icon circle */}
              <div className="relative z-10 w-16 h-16 rounded-full bg-[#0D2740] border border-teal/30 flex items-center justify-center shadow-lg shadow-teal/10">
                <Icon size={26} className="text-teal" strokeWidth={1.5} />
              </div>

              {/* Step number */}
              <span className="text-[10px] font-mono font-semibold text-teal/60 tracking-widest">
                STEP {num}
              </span>

              <h3 className="font-display text-base font-semibold text-snow">
                {title}
              </h3>

              <p className="text-mist text-sm leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>

        {/* LLM agnostic note */}
        <div className="mt-12 mx-auto max-w-2xl rounded-2xl border border-teal/20 bg-teal/5 px-8 py-6 text-center">
          <p className="text-sm text-mist">
            <span className="text-teal font-semibold">Fully LLM-agnostic.</span>{' '}
            Works with ChatGPT, Claude, Gemini, Llama, Mistral, or any custom
            model. Your model choice — zero lock-in.
          </p>
        </div>
      </div>
    </section>
  )
}
