import type { Metadata } from 'next'
import Navbar from '../../components/navigation/Navbar'
import Footer from '../../components/footer/Footer'
import OurWorkHero from '../../components/our-work/OurWorkHero'
import FeaturedShowcase from '../../components/our-work/FeaturedShowcase'
import CaseStudySections from '../../components/our-work/CaseStudySections'
import ModulesAndGallery from '../../components/our-work/ModulesAndGallery'
import ArchitectureAndFlows from '../../components/our-work/ArchitectureAndFlows'
import StackProcessReflection from '../../components/our-work/StackProcessReflection'

export const metadata: Metadata = {
  title: 'Our Work — Elderly Seva Case Study | Vira Technologies',
  description:
    'A detailed editorial case study showcasing Elderly Seva, a Flutter-based elderly care platform verified from the Elder-App repository.',
}

export default function OurWorkPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <OurWorkHero />
        <FeaturedShowcase />
        <CaseStudySections />
        <ModulesAndGallery />
        <ArchitectureAndFlows />
        <StackProcessReflection />
      </main>
      <Footer />
    </div>
  )
}
