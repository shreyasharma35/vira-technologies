import type { Metadata } from 'next'
import Navbar from '../../components/navigation/Navbar'
import Footer from '../../components/footer/Footer'
import SolutionsHero from '../../components/solutions-page/SolutionsHero'
import IndustrySolutionsSection from '../../components/solutions-page/IndustrySolutionsSection'
import HowWeHelpProcess from '../../components/solutions-page/HowWeHelpProcess'
import TechnologyCapabilities from '../../components/solutions-page/TechnologyCapabilities'
import WhyWorkWithVira from '../../components/solutions-page/WhyWorkWithVira'
import IndustryDiscoveryCTA from '../../components/solutions-page/IndustryDiscoveryCTA'
import SolutionsFinalCTA from '../../components/solutions-page/SolutionsFinalCTA'

export const metadata: Metadata = {
  title: 'Industry Solutions — Vira Technologies',
  description:
    'Technology solutions designed for Healthcare, Education, Retail & E-commerce, Real Estate, Finance & Professional Services, and Startups.',
}

export default function SolutionsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <SolutionsHero />
        <IndustrySolutionsSection />
        <HowWeHelpProcess />
        <TechnologyCapabilities />
        <WhyWorkWithVira />
        <IndustryDiscoveryCTA />
        <SolutionsFinalCTA />
      </main>
      <Footer />
    </div>
  )
}
