import { Navigation } from "@/components/navigation"
import AyurvedicHero from "@/components/hero-section"
import { FeaturesOverview } from "@/components/features-overview"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <AyurvedicHero/>
      <FeaturesOverview />
      <Footer />
    </main>
  )
}
