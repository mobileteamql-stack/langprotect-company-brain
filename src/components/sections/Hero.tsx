'use client'

import { Shield, ChevronRight, Lock, Eye, AlertTriangle } from 'lucide-react'

const THREAT_CHIPS = [
  { icon: AlertTriangle, label: 'Prompt Injection',  color: 'text-crimson' },
  { icon: Lock,          label: 'PII Leak Blocked',  color: 'text-teal'    },
  { icon: Eye,           label: 'Shadow AI Detected', color: 'text-amber'  },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background grid + radial glow */}
      <div className="absolute inset-0 bg-grid-void" />
      <div className="absolute inset-0 bg-gradient-radial from-teal/5 via-transparent to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-teal/4 blur-[120px] pointer-events-none" />

      {/* Animated outer ring */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full border border-teal/10 animate-pulse-slow pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full border border-teal/8 animate-pulse-slow [animation-delay:1s] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal/30 bg-teal/8 text-teal text-sm font-medium mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
          Real-time AI Firewall — under 50ms latency
        </div>

        {/* Headline */}
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.08] tracking-tight mb-6">
          Secure every{' '}
          <br className="hidden sm:block" />
          <span className="text-gradient-teal">AI interaction</span>
          <br className="hidden sm:block" />
          in your enterprise
        </h1>

        {/* Sub */}
        <p className="text-mist text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
          Block prompt injections, prevent data leaks, and govern AI agents
          across your stack — whether it's your team using ChatGPT or your
          own LLM-powered applications.
        </p>

        {/* CTA row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-teal text-[#040B14] font-semibold text-sm hover:bg-cyan transition-all duration-200 shadow-lg shadow-teal/20"
          >
            Get a Demo
            <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border border-[#2DD4BF30] text-snow text-sm font-medium hover:border-teal/60 hover:bg-teal/5 transition-all duration-200"
          >
            See how it works
          </a>
        </div>

        {/* Live threat chips */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <span className="text-mist text-xs uppercase tracking-widest">Live signals:</span>
          {THREAT_CHIPS.map(({ icon: Icon, label, color }) => (
            <div
              key={label}
              className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#071A2B] border border-[#2DD4BF18] text-xs font-mono"
            >
              <Icon size={12} className={color} />
              <span className="text-snow/80">{label}</span>
              <span className="w-1 h-1 rounded-full bg-teal animate-ping" />
            </div>
          ))}
        </div>

        {/* Shield hero icon */}
        <div className="mt-14 flex justify-center">
          <div className="relative animate-float">
            <Shield
              size={96}
              className="text-teal shield-glow"
              strokeWidth={1}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Lock size={36} className="text-teal/80" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        {/* Trust note */}
        <p className="mt-6 text-mist text-xs">
          Protecting interactions across{' '}
          <span className="text-teal font-semibold">5,200+</span> AI tools
          · ISO 27001 certified
        </p>
      </div>
    </section>
  )
}
