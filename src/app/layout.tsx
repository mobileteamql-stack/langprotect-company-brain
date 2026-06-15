import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'LangProtect | Enterprise AI Security Platform',
  description:
    'Enterprise-grade security for every AI interaction. Block prompt injections, prevent data leaks, and govern AI agents in real time — under 50ms.',
  keywords: [
    'AI security',
    'prompt injection',
    'LLM security',
    'AI firewall',
    'enterprise AI',
    'data leak prevention',
    'AI governance',
  ],
  openGraph: {
    title: 'LangProtect | Enterprise AI Security Platform',
    description:
      'Real-time protection for your AI apps, agents, and employees. Stop threats before they reach your LLMs.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LangProtect | Enterprise AI Security Platform',
    description:
      'Real-time protection for your AI apps, agents, and employees.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  )
}
