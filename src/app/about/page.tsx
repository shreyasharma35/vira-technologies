import type { Metadata } from 'next'
import Navbar from '../../components/navigation/Navbar'
import Footer from '../../components/footer/Footer'
import AboutHero from '../../components/about/AboutHero'
import WhoWeAre from '../../components/about/WhoWeAre'
import MissionVision from '../../components/about/MissionVision'
import WhatDrivesUs from '../../components/about/WhatDrivesUs'
import OurApproach from '../../components/about/OurApproach'
import RealWorldPurpose from '../../components/about/RealWorldPurpose'
import AboutCTA from '../../components/about/AboutCTA'

export const metadata: Metadata = {
  title: 'About Us — Vira Technologies',
  description:
    'At Vira Technologies, we turn ambitious ideas into meaningful digital solutions through software engineering, AI, automation, and cloud technologies.',
}

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <AboutHero />
        <WhoWeAre />
        <MissionVision />
        <WhatDrivesUs />
        <OurApproach />
        <RealWorldPurpose />
        <AboutCTA />
      </main>
      <Footer />
    </div>
  )
}
