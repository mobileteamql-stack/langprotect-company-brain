import Navbar      from '@/components/layout/Navbar'
import Footer      from '@/components/layout/Footer'
import Hero        from '@/components/sections/Hero'
import Platform    from '@/components/sections/Platform'
import Features    from '@/components/sections/Features'
import HowItWorks  from '@/components/sections/HowItWorks'
import Stats       from '@/components/sections/Stats'
import CTA         from '@/components/sections/CTA'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Platform />
        <Features />
        <HowItWorks />
        <Stats />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
