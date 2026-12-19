import type { Metadata } from 'next'
import Navbar from '../../components/navigation/Navbar'
import Footer from '../../components/footer/Footer'
import ServicesHero from '../../components/services-page/ServicesHero'
import ServicesIntro from '../../components/services-page/ServicesIntro'
import CoreServicesGrid from '../../components/services-page/CoreServicesGrid'
import HowWeDeliver from '../../components/services-page/HowWeDeliver'
import TechStackSection from '../../components/services-page/TechStackSection'
import WhyChooseServices from '../../components/services-page/WhyChooseServices'
import ServicesFAQ from '../../components/services-page/ServicesFAQ'
import ServicesCTA from '../../components/services-page/ServicesCTA'

export const metadata: Metadata = {
  title: 'Services — Vira Technologies',
  description:
    'Website and web application development, mobile apps, AI integration, chatbots, business process automation, cloud infrastructure, and server monitoring.',
}

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <ServicesHero />
        <ServicesIntro />
        <CoreServicesGrid />
        <HowWeDeliver />
        <TechStackSection />
        <WhyChooseServices />
        <ServicesFAQ />
        <ServicesCTA />
      </main>
      <Footer />
    </div>
  )
}
