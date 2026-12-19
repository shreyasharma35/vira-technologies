export interface RelevantServiceLink {
  label: string
  href: string
}

export interface IndustrySolution {
  id: 'healthcare' | 'education' | 'retail' | 'real-estate' | 'finance' | 'startups'
  number: string
  name: string
  shortName: string
  headline: string
  howWeHelp: string
  challenges: string[]
  solutions: string[]
  benefits: string[]
  relevantServices: RelevantServiceLink[]
  ctaLabel: string
}

export const INDUSTRY_SOLUTIONS: IndustrySolution[] = [
  {
    id: 'healthcare',
    number: '01',
    name: 'Healthcare Solutions',
    shortName: 'Healthcare',
    headline: 'Building Better Digital Healthcare Experiences.',
    howWeHelp:
      'We build accessible, well-structured software platforms that organize patient and care information, streamline scheduling, and improve day-to-day coordination between patients, families, and care teams.',
    challenges: [
      'Disorganized patient information.',
      'Difficulty coordinating appointments.',
      'Manual administrative processes.',
      'Communication gaps between patients and caregivers.',
    ],
    solutions: [
      'Patient management platforms',
      'Appointment booking systems',
      'Digital health record applications',
      'Medicine reminder systems',
      'Healthcare dashboards',
      'AI-powered healthcare information assistants',
    ],
    benefits: [
      'Better information organization.',
      'Improved coordination.',
      'Reduced repetitive administration.',
      'More accessible digital experiences.',
    ],
    relevantServices: [
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'Mobile App Development', href: '/services/mobile-app-development' },
      { label: 'AI Development', href: '/services/ai-development' },
    ],
    ctaLabel: 'Discuss Healthcare Solutions',
  },
  {
    id: 'education',
    number: '02',
    name: 'Education Solutions',
    shortName: 'Education',
    headline: 'Making Learning and Education Management Smarter.',
    howWeHelp:
      'We engineer clear web and mobile education platforms that centralize student records, simplify attendance and assessments, and connect educators, students, and administrators.',
    challenges: [
      'Manual attendance and administration.',
      'Difficulty managing student information.',
      'Limited digital learning tools.',
      'Communication gaps.',
    ],
    solutions: [
      'Learning management systems',
      'Student and teacher dashboards',
      'Online examination platforms',
      'Attendance management',
      'Educational mobile applications',
      'AI-powered learning assistants',
    ],
    benefits: [
      'Simplified administration.',
      'Organized student information.',
      'Better access to learning resources.',
      'More efficient communication.',
    ],
    relevantServices: [
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'Mobile App Development', href: '/services/mobile-app-development' },
      { label: 'Chatbot Development', href: '/services/chatbot-development' },
    ],
    ctaLabel: 'Discuss Education Solutions',
  },
  {
    id: 'retail',
    number: '03',
    name: 'Retail & E-commerce Solutions',
    shortName: 'Retail & E-commerce',
    headline: 'Creating Better Digital Shopping Experiences.',
    howWeHelp:
      'We build custom storefronts, order and inventory portals, and automated notification workflows that connect customer shopping experiences directly to back-office operations.',
    challenges: [
      'Manual inventory tracking.',
      'Difficulty managing orders.',
      'Disconnected customer information.',
      'Repetitive business operations.',
    ],
    solutions: [
      'E-commerce platforms',
      'Inventory management systems',
      'Order tracking applications',
      'Customer management dashboards',
      'Payment gateway integrations',
      'Automated notifications',
    ],
    benefits: [
      'Easier order management.',
      'Improved customer experience.',
      'Better operational visibility.',
      'Reduced repetitive tasks.',
    ],
    relevantServices: [
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'Business Automation', href: '/services/business-automation' },
      { label: 'Cloud Infrastructure', href: '/services/cloud-infrastructure' },
    ],
    ctaLabel: 'Discuss Retail Solutions',
  },
  {
    id: 'real-estate',
    number: '04',
    name: 'Real Estate Solutions',
    shortName: 'Real Estate',
    headline: 'Transforming Property Management Through Technology.',
    howWeHelp:
      'We design structured property portals, lead-tracking dashboards, and automated inquiry and scheduling workflows so real estate teams manage listings and client follow-ups smoothly.',
    challenges: [
      'Managing property listings.',
      'Tracking customer inquiries.',
      'Coordinating appointments.',
      'Managing property-related information.',
    ],
    solutions: [
      'Property listing platforms',
      'Property management systems',
      'Lead management dashboards',
      'Appointment scheduling systems',
      'Customer inquiry automation',
    ],
    benefits: [
      'Organized property information.',
      'Easier lead tracking.',
      'Better coordination.',
      'More efficient daily operations.',
    ],
    relevantServices: [
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'Chatbot Development', href: '/services/chatbot-development' },
      { label: 'Business Automation', href: '/services/business-automation' },
    ],
    ctaLabel: 'Discuss Real Estate Solutions',
  },
  {
    id: 'finance',
    number: '05',
    name: 'Finance & Professional Services',
    shortName: 'Finance & Services',
    headline: 'Smarter Digital Systems for Professional Operations.',
    howWeHelp:
      'We build custom internal software, structured reporting dashboards, document portals, and role-based workflows that help professional teams organize records and reduce manual administration.',
    challenges: [
      'Manual reporting.',
      'Disorganized documents.',
      'Repetitive administrative tasks.',
      'Limited visibility into business operations.',
    ],
    solutions: [
      'Business reporting dashboards',
      'Financial data visualization',
      'Document management platforms',
      'Workflow automation',
      'Secure role-based applications',
      'Custom business software',
    ],
    benefits: [
      'Better operational visibility.',
      'Organized information.',
      'More efficient workflows.',
      'Improved access control through appropriate security design.',
    ],
    relevantServices: [
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'Business Automation', href: '/services/business-automation' },
      { label: 'Server Monitoring', href: '/services/server-monitoring' },
    ],
    ctaLabel: 'Discuss Finance & Operations',
  },
  {
    id: 'startups',
    number: '06',
    name: 'Startups & Growing Businesses',
    shortName: 'Startups & Growth',
    headline: 'From Your First Idea to a Scalable Digital Product.',
    howWeHelp:
      'We partner with founders and growing teams to turn product ideas into working MVPs, choose practical architectures, and establish cloud foundations that evolve cleanly as requirements grow.',
    challenges: [
      'Turning ideas into working products.',
      'Limited technical resources.',
      'Choosing suitable technologies.',
      'Managing growth and infrastructure.',
    ],
    solutions: [
      'MVP development',
      'Custom software development',
      'Web and mobile applications',
      'AI-powered integrations',
      'Business automation',
      'Cloud infrastructure',
    ],
    benefits: [
      'Faster validation of product ideas.',
      'Solutions built around business requirements.',
      'Flexible development foundations.',
      'Technology that can evolve with the business.',
    ],
    relevantServices: [
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'Mobile App Development', href: '/services/mobile-app-development' },
      { label: 'Cloud Infrastructure', href: '/services/cloud-infrastructure' },
    ],
    ctaLabel: 'Discuss Startup & MVP Builds',
  },
]
