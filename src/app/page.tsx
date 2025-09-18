import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import ValueProps from '@/components/ValueProps'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-surface-base">
      <Navigation />
      <Hero />
      <ValueProps />
      <Footer />
    </main>
  )
}
