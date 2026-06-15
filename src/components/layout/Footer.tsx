import { Shield, Twitter, Linkedin, Youtube } from 'lucide-react'

const PRODUCT_LINKS = [
  { label: 'Guardia (For Employees)', href: '#' },
  { label: 'Armor (For AI Apps)',     href: '#' },
  { label: 'Vector (For Agents/MCP)', href: '#' },
]

const USE_CASE_LINKS = [
  { label: 'Shadow AI Detection',  href: '#' },
  { label: 'Prompt Injection Defense', href: '#' },
  { label: 'PII / PHI Protection', href: '#' },
  { label: 'AI Governance',        href: '#' },
  { label: 'Agent Control Plane',  href: '#' },
]

const RESOURCE_LINKS = [
  { label: 'Blog',           href: '#' },
  { label: 'Whitepapers',    href: '#' },
  { label: 'Solution Briefs', href: '#' },
  { label: 'AI Escape Room', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-[#040B14] border-t border-[#2DD4BF14] pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-6">
        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Shield size={22} className="text-teal" strokeWidth={1.5} />
              <span className="font-display font-semibold text-base">
                Lang<span className="text-teal">Protect</span>
              </span>
            </div>
            <p className="text-mist text-sm leading-relaxed mb-5 max-w-[220px]">
              Enterprise-grade security for every AI interaction. Zero lock-in.
              Full protection.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" aria-label="Twitter" className="text-mist hover:text-teal transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" aria-label="LinkedIn" className="text-mist hover:text-teal transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" aria-label="YouTube" className="text-mist hover:text-teal transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-teal mb-4">Product</h4>
            <ul className="space-y-2.5">
              {PRODUCT_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-mist hover:text-snow transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Use Cases */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-teal mb-4">Use Cases</h4>
            <ul className="space-y-2.5">
              {USE_CASE_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-mist hover:text-snow transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-teal mb-4">Resources</h4>
            <ul className="space-y-2.5">
              {RESOURCE_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-mist hover:text-snow transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#2DD4BF10] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-mist text-xs">
            © {new Date().getFullYear()} LangProtect. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-mist text-xs hover:text-teal transition-colors">Privacy Policy</a>
            <a href="#" className="text-mist text-xs hover:text-teal transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
