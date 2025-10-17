import Header from "@/components/header"
import Hero from "@/components/hero"
import Features from "@/components/features"
import Architecture from "@/components/architecture"
import TechStack from "@/components/tech-stack"
import Queries from "@/components/queries"
import CTA from "@/components/cta"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Features />
      <Architecture />
      <TechStack />
      <Queries />
      <CTA />
      <Footer />
    </main>
  )
}
