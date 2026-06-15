'use client'

import { useState } from 'react'
import { ChevronRight, CheckCircle } from 'lucide-react'

export default function CTA() {
  const [submitted, setSubmitted] = useState(false)
  const [email, setEmail]         = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-28 px-6 relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-teal/15 to-transparent" />

      {/* Glow backdrop */}
      <div className="absolute inset-0 bg-gradient-radial from-teal/6 via-transparent to-transparent pointer-events-none" />

      <div className="mx-auto max-w-3xl relative">
        <div className="rounded-3xl border border-teal/25 bg-[#071A2B] p-10 sm:p-14 text-center shadow-2xl shadow-teal/5">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-teal/30 bg-teal/8 text-teal text-xs font-semibold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
            Get started today
          </div>

          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Secure your AI.
            <br />
            <span className="text-gradient-teal">Ship with confidence.</span>
          </h2>

          <p className="text-mist text-base max-w-lg mx-auto mb-10">
            Join teams who protect their AI stack with LangProtect. Set up
            in under a week. No architecture changes required.
          </p>

          {submitted ? (
            <div className="flex flex-col items-center gap-3">
              <CheckCircle size={44} className="text-teal" strokeWidth={1.5} />
              <p className="text-snow font-semibold text-lg">You&apos;re on the list!</p>
              <p className="text-mist text-sm">We&apos;ll reach out shortly to schedule your demo.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="flex-1 max-w-xs px-4 py-3 rounded-lg bg-[#0D2740] border border-[#2DD4BF30] text-snow placeholder:text-mist text-sm focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal transition-colors"
              />
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-teal text-[#040B14] font-semibold text-sm hover:bg-cyan transition-colors duration-200"
              >
                Request a Demo
                <ChevronRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </form>
          )}

          {/* Trust signals */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            {['ISO 27001 certified', 'No architecture changes', 'Deploy in under a week'].map((t) => (
              <span key={t} className="flex items-center gap-1.5 text-mist text-xs">
                <CheckCircle size={12} className="text-teal" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
