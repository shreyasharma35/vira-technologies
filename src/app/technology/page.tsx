import type { Metadata } from 'next'
import Navbar from '../../components/navigation/Navbar'
import Footer from '../../components/footer/Footer'
import TechnologyHero from '../../components/technology-page/TechnologyHero'
import TechnologyEcosystem from '../../components/technology-page/TechnologyEcosystem'
import ArchitectureInteractive from '../../components/technology-page/ArchitectureInteractive'
import ChoosingTechnology from '../../components/technology-page/ChoosingTechnology'
import EngineeringApproach from '../../components/technology-page/EngineeringApproach'
import TechnologyRealProject from '../../components/technology-page/TechnologyRealProject'
import TechnologyCTA from '../../components/technology-page/TechnologyCTA'

export const metadata: Metadata = {
  title: 'Our Technology — Vira Technologies',
  description:
    'Explore how Vira Technologies combines frontend, backend, mobile, database, AI, and cloud technologies to build reliable digital products.',
}

export default function TechnologyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <TechnologyHero />
        <TechnologyEcosystem />
        <ArchitectureInteractive />
        <ChoosingTechnology />
        <EngineeringApproach />
        <TechnologyRealProject />
        <TechnologyCTA />
      </main>
      <Footer />
    </div>
  )
}
