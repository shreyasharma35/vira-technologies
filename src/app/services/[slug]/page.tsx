import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Navbar from '../../../components/navigation/Navbar'
import Footer from '../../../components/footer/Footer'
import ServiceDetailView from '../../../components/services-page/ServiceDetailView'
import { SERVICES, getServiceBySlug } from '../../../data/services'

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) {
    return {
      title: 'Service Not Found — Vira Technologies',
    }
  }

  return {
    title: `${service.title} — Vira Technologies`,
    description: service.shortDescription,
  }
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    notFound()
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <ServiceDetailView service={service} />
      </main>
      <Footer />
    </div>
  )
}
