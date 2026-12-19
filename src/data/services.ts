export interface ServiceFAQ {
  question: string
  answer: string
}

export interface ServiceFeature {
  title: string
  description: string
}

export interface ServiceApproachStep {
  step: string
  title: string
  detail: string
}

export interface ServiceUseCase {
  title: string
  scenario: string
}

export interface ServiceDefinition {
  number: string
  slug:
    | 'web-development'
    | 'mobile-app-development'
    | 'ai-development'
    | 'chatbot-development'
    | 'business-automation'
    | 'cloud-infrastructure'
    | 'server-monitoring'
  title: string
  shortDescription: string
  capabilities: string[]
  iconName: 'globe' | 'smartphone' | 'brain' | 'message' | 'workflow' | 'cloud' | 'activity'
  tagline: string
  overview: string
  problemsSolved: string[]
  features: ServiceFeature[]
  approach: ServiceApproachStep[]
  technologies: string[]
  useCases: ServiceUseCase[]
  faqs: ServiceFAQ[]
}

export const SERVICES: ServiceDefinition[] = [
  {
    number: '01',
    slug: 'web-development',
    title: 'Website & Web Application Development',
    shortDescription:
      'Responsive websites and powerful web applications designed to deliver engaging experiences and support business growth.',
    capabilities: [
      'Business websites',
      'Custom web applications',
      'Admin dashboards',
      'E-commerce platforms',
      'API integrations',
    ],
    iconName: 'globe',
    tagline: 'Modern web architecture built for clarity, speed, and everyday usability.',
    overview:
      'Your website or web application is often the primary interface between your organization and its customers or internal teams. We engineer responsive, accessible web platforms—from company flagship sites to data-driven admin dashboards and custom portals—structured around clean code and dependable performance.',
    problemsSolved: [
      'Outdated, slow websites that fail to communicate brand credibility or work cleanly on mobile devices.',
      'Disconnected spreadsheets and manual tools that can be unified into a single browser-based portal.',
      'Rigid template platforms that block custom business logic, role permissions, or third-party integrations.',
      'Difficult-to-maintain frontends where small content or layout updates require risky manual edits.',
    ],
    features: [
      {
        title: 'Responsive Interface Engineering',
        description:
          'Layouts tested across desktop, laptop, tablet, and mobile viewports with accessible typography and clear navigation.',
      },
      {
        title: 'Custom Portals & Admin Dashboards',
        description:
          'Role-based views, structured tables, and management workflows tailored to how your team actually works.',
      },
      {
        title: 'API & Service Integration',
        description:
          'Clean connections to backend databases, payment gateways, authentication providers, and external business tools.',
      },
      {
        title: 'Maintainable Component Architecture',
        description:
          'Modular React and Next.js codebases built so new features and pages can be added cleanly over time.',
      },
    ],
    approach: [
      {
        step: '01',
        title: 'Information Architecture',
        detail: 'Map user journeys, page hierarchy, and core data models before writing UI code.',
      },
      {
        step: '02',
        title: 'Interface & System Design',
        detail: 'Establish a consistent design system, responsive breakpoints, and API contracts.',
      },
      {
        step: '03',
        title: 'Iterative Full-Stack Build',
        detail: 'Develop frontend components and backend endpoints together with clean TypeScript types.',
      },
      {
        step: '04',
        title: 'Cross-Device Validation',
        detail: 'Verify accessibility, build stability, and layout consistency across screen sizes.',
      },
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Flutter Web', 'FastAPI', 'Node.js', 'PostgreSQL'],
    useCases: [
      {
        title: 'Company Flagship & Service Platforms',
        scenario:
          'A structured multi-page web presence with clear service discovery, interactive previews, and lead-capture workflows.',
      },
      {
        title: 'Operations & Client Portals',
        scenario:
          'A browser-accessible dashboard where staff, partners, or customers manage requests, records, and status updates.',
      },
      {
        title: 'Digital Storefronts & Catalogs',
        scenario:
          'Custom e-commerce experiences with structured product filtering, cart flows, and order management integrations.',
      },
    ],
    faqs: [
      {
        question: 'Do you build both marketing websites and custom web applications?',
        answer:
          'Yes. We build everything from multi-page corporate websites to authenticated web applications with custom dashboards and database-backed workflows.',
      },
      {
        question: 'Will the website work properly on mobile phones and tablets?',
        answer:
          'Yes. Every layout is engineered responsively so navigation, grids, forms, and interactive elements adapt cleanly across mobile, tablet, laptop, and desktop screens.',
      },
      {
        question: 'Can you connect our web application to existing APIs or databases?',
        answer:
          'Yes. We design clean REST API integrations and can connect your web interface to existing backend services or PostgreSQL databases.',
      },
    ],
  },
  {
    number: '02',
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    shortDescription:
      'Mobile experiences built to connect businesses with their customers through intuitive and reliable applications.',
    capabilities: [
      'Android applications',
      'iOS applications',
      'Cross-platform development',
      'Mobile UI/UX',
      'Backend integration',
    ],
    iconName: 'smartphone',
    tagline: 'Thoughtful mobile applications engineered for smooth everyday interaction.',
    overview:
      'Mobile devices are where customers and field teams expect immediate, intuitive access. We design and build Android, iOS, and cross-platform mobile applications backed by structured APIs—focusing on clear navigation, responsive screens, and reliable data synchronization.',
    problemsSolved: [
      'Web-only tools that feel awkward on phones when users need quick, on-the-go access.',
      'Inconsistent user experiences when separate Android and iOS builds drift out of sync.',
      'Cluttered mobile screens that overwhelm first-time or non-technical users.',
      'Mobile apps held back by fragile or slow backend APIs.',
    ],
    features: [
      {
        title: 'Cross-Platform & Native Reach',
        description:
          'Unified engineering approaches that deliver consistent experiences across Android and iOS devices.',
      },
      {
        title: 'Human-Centered Mobile UI/UX',
        description:
          'Readable typography, clear touch targets, and focused user flows designed for real-world use.',
      },
      {
        title: 'Structured Backend Connectivity',
        description:
          'Reliable API integration, authentication, and database synchronization between mobile clients and cloud services.',
      },
      {
        title: 'Accessible Role Experiences',
        description:
          'Tailored views for different user roles—such as customers, staff, families, or coordinators.',
      },
    ],
    approach: [
      {
        step: '01',
        title: 'Workflow & Device Mapping',
        detail: 'Identify core mobile tasks, user roles, and connectivity requirements.',
      },
      {
        step: '02',
        title: 'Mobile Wireframing',
        detail: 'Design thumb-friendly navigation and clear screen hierarchies.',
      },
      {
        step: '03',
        title: 'App & API Engineering',
        detail: 'Build mobile screens alongside dependable backend endpoints and data models.',
      },
      {
        step: '04',
        title: 'Device Testing & Release Prep',
        detail: 'Validate screen responsiveness, state handling, and store readiness.',
      },
    ],
    technologies: ['Flutter', 'React Native', 'TypeScript', 'FastAPI', 'REST APIs', 'PostgreSQL'],
    useCases: [
      {
        title: 'Customer Engagement & Service Apps',
        scenario:
          'Mobile portals allowing customers to browse services, track requests, and receive timely updates.',
      },
      {
        title: 'Care & Community Coordination',
        scenario:
          'Accessible mobile interfaces helping families, coordinators, and members stay informed with minimal friction.',
      },
      {
        title: 'Internal Field & Operations Tools',
        scenario:
          'Lightweight mobile apps enabling teams to log updates, verify tasks, and sync records from anywhere.',
      },
    ],
    faqs: [
      {
        question: 'Should we choose cross-platform or separate native apps?',
        answer:
          'For most business applications, cross-platform frameworks like Flutter allow faster iteration and consistent behavior across Android and iOS from a shared codebase.',
      },
      {
        question: 'Can you build the backend API alongside the mobile app?',
        answer:
          'Yes. We design and build both the mobile client and the backend APIs and PostgreSQL database that power it.',
      },
      {
        question: 'How do you approach mobile usability for diverse audiences?',
        answer:
          'We prioritize clear visual hierarchy, generous spacing, readable text sizes, and straightforward navigation flows.',
      },
    ],
  },
  {
    number: '03',
    slug: 'ai-development',
    title: 'AI Development & Integration',
    shortDescription:
      'Bring intelligence into your products and workflows with practical AI-powered solutions.',
    capabilities: [
      'AI-powered applications',
      'LLM integrations',
      'AI assistants',
      'Intelligent data processing',
      'AI API integration',
    ],
    iconName: 'brain',
    tagline: 'Applied artificial intelligence designed around real operational value.',
    overview:
      'AI delivers the strongest results when it is integrated thoughtfully into real workflows—not bolted on as a novelty. We help businesses incorporate LLM capabilities, intelligent document or data processing, and AI-assisted product features with clear boundaries, reliable APIs, and human-friendly interfaces.',
    problemsSolved: [
      'Teams spending hours manually reading, summarizing, or categorizing unstructured text and inquiries.',
      'Products that lack intelligent search, guided assistance, or context-aware recommendations.',
      'Uncertainty around how to connect external AI APIs safely into existing software stacks.',
      'Disconnected AI experiments that never make it into a clean, usable production interface.',
    ],
    features: [
      {
        title: 'Structured LLM Integration',
        description:
          'Clean backend integration with language model APIs, prompt orchestration, and predictable response formatting.',
      },
      {
        title: 'Intelligent Data Processing',
        description:
          'Automated extraction, classification, and summarization pipelines that turn messy inputs into structured records.',
      },
      {
        title: 'AI-Assisted Product Features',
        description:
          'Embedded assistants, smart drafting, and semantic lookup built directly inside your web or mobile app.',
      },
      {
        title: 'Guardrails & Fallback Design',
        description:
          'Clear error handling, transparent UI states, and human-in-the-loop review where accuracy matters.',
      },
    ],
    approach: [
      {
        step: '01',
        title: 'Use-Case Evaluation',
        detail: 'Identify where AI adds measurable clarity or speed versus where deterministic logic is better.',
      },
      {
        step: '02',
        title: 'Prompt & Data Architecture',
        detail: 'Structure context retrieval, input validation, and output schemas.',
      },
      {
        step: '03',
        title: 'API & UI Integration',
        detail: 'Connect AI services behind clean backend endpoints and responsive user interfaces.',
      },
      {
        step: '04',
        title: 'Evaluation & Refinement',
        detail: 'Test edge cases, latency, and fallback behavior before rollout.',
      },
    ],
    technologies: ['Python', 'FastAPI', 'TypeScript', 'Next.js', 'LLM APIs', 'PostgreSQL'],
    useCases: [
      {
        title: 'Internal Knowledge & Document Assistants',
        scenario:
          'Helping teams query structured documentation, policies, or product guides in plain language.',
      },
      {
        title: 'Intake Triage & Summarization',
        scenario:
          'Automatically categorizing incoming requests and preparing concise summaries for human review.',
      },
      {
        title: 'Smart Product Workflows',
        scenario:
          'Adding AI-assisted drafting, tagging, or guided onboarding inside existing customer software.',
      },
    ],
    faqs: [
      {
        question: 'Can you integrate AI into an existing software product?',
        answer:
          'Yes. We can add AI endpoints and UI features alongside your current web or mobile application without requiring a full rebuild.',
      },
      {
        question: 'Do we need to train a custom model from scratch?',
        answer:
          'In most business scenarios, integrating established LLM APIs with well-structured prompts and your own data context is faster, more practical, and easier to maintain.',
      },
      {
        question: 'How do you keep AI features reliable in production?',
        answer:
          'We validate inputs and outputs, handle API timeouts gracefully, and design UIs that clearly communicate AI-assisted suggestions.',
      },
    ],
  },
  {
    number: '04',
    slug: 'chatbot-development',
    title: 'Chatbot Development',
    shortDescription:
      'Build conversational experiences that help businesses communicate, assist and engage with customers.',
    capabilities: [
      'Customer support chatbots',
      'Website chatbots',
      'AI conversational assistants',
      'Knowledge-based chatbots',
      'Business workflow integration',
    ],
    iconName: 'message',
    tagline: 'Conversational interfaces that guide users clearly and connect to real workflows.',
    overview:
      'Well-designed chatbots reduce friction for visitors and customers by answering common questions immediately, guiding service discovery, and routing inquiries cleanly. We build website chatbots, knowledge-based assistants, and workflow-connected conversational interfaces tailored to your tone and business rules.',
    problemsSolved: [
      'Visitors leaving a website because they cannot quickly find answers to common questions.',
      'Support teams repeatedly answering the same routine inquiries manually.',
      'Static contact forms that fail to capture helpful context before a conversation starts.',
      'Generic chat widgets that feel disconnected from your actual services and brand.',
    ],
    features: [
      {
        title: 'Knowledge-Grounded Responses',
        description:
          'Assistants structured around your approved service details, FAQs, and business documentation.',
      },
      {
        title: 'Custom Branded Chat Interfaces',
        description:
          'Clean, accessible chat UIs designed to match your website or application seamlessly.',
      },
      {
        title: 'Workflow & Lead Handoff',
        description:
          'Structured capture of user intent, project details, or support context for your team.',
      },
      {
        title: 'Guided Quick-Action Flows',
        description:
          'Interactive topic prompts and structured options that help users get answers in fewer clicks.',
      },
    ],
    approach: [
      {
        step: '01',
        title: 'Conversation Mapping',
        detail: 'Define top visitor questions, escalation paths, and tone of voice.',
      },
      {
        step: '02',
        title: 'Knowledge Structuring',
        detail: 'Organize approved company content and fallback responses.',
      },
      {
        step: '03',
        title: 'Widget & Backend Build',
        detail: 'Implement the responsive chat interface and backend conversation logic.',
      },
      {
        step: '04',
        title: 'Testing & Calibration',
        detail: 'Verify edge-case phrasing, mobile usability, and handoff reliability.',
      },
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Python', 'FastAPI', 'LLM APIs'],
    useCases: [
      {
        title: 'Website Service & Inquiry Assistant',
        scenario:
          'Greeting visitors, explaining service capabilities, and collecting structured project inquiries.',
      },
      {
        title: 'Customer Support Triage Bot',
        scenario:
          'Handling common troubleshooting or policy questions before routing complex cases to staff.',
      },
      {
        title: 'Internal Onboarding Assistant',
        scenario:
          'Helping team members locate internal processes and technical guides quickly.',
      },
    ],
    faqs: [
      {
        question: 'Can a chatbot answer questions based on our own business information?',
        answer:
          'Yes. We structure knowledge-based chatbots around your approved documentation, service descriptions, and FAQs.',
      },
      {
        question: 'Can the chatbot pass conversations or leads to our team?',
        answer:
          'Yes. We can integrate structured lead capture, email notifications, or CRM/API handoffs when a user needs human follow-up.',
      },
      {
        question: 'Will the chat widget work smoothly on mobile browsers?',
        answer:
          'Yes. Our conversational interfaces are built responsively so typing, scrolling, and quick-reply buttons work cleanly on small screens.',
      },
    ],
  },
  {
    number: '05',
    slug: 'business-automation',
    title: 'Business Process Automation',
    shortDescription:
      'Reduce repetitive work and improve operational efficiency through intelligent automation.',
    capabilities: [
      'Workflow automation',
      'Process integration',
      'Automated notifications',
      'Data synchronization',
      'Business task automation',
    ],
    iconName: 'workflow',
    tagline: 'Connected digital workflows that eliminate manual bottlenecks.',
    overview:
      'Growing teams often lose hours each week copying data between tools, sending manual follow-ups, and reconciling status updates. We engineer reliable workflow automations and system integrations that connect your software tools, synchronize records accurately, and trigger timely notifications.',
    problemsSolved: [
      'Manual copy-pasting between forms, spreadsheets, databases, and communication channels.',
      'Delayed internal or customer notifications when key workflow milestones occur.',
      'Human errors introduced during repetitive data entry and formatting tasks.',
      'Lack of visibility across multi-step operational processes.',
    ],
    features: [
      {
        title: 'Cross-System Process Integration',
        description:
          'API-driven bridges connecting web apps, databases, and external business platforms.',
      },
      {
        title: 'Event-Driven Notifications',
        description:
          'Automated alerts and status updates triggered accurately when records change.',
      },
      {
        title: 'Scheduled & Batch Synchronization',
        description:
          'Consistent background jobs that keep data aligned across systems without manual intervention.',
      },
      {
        title: 'Audit-Friendly Execution Logs',
        description:
          'Clear status tracking and error reporting so your team can verify automated runs.',
      },
    ],
    approach: [
      {
        step: '01',
        title: 'Process Audit',
        detail: 'Document existing manual steps, bottlenecks, and data handoffs.',
      },
      {
        step: '02',
        title: 'Workflow Architecture',
        detail: 'Design triggers, validation rules, and failure recovery paths.',
      },
      {
        step: '03',
        title: 'Integration Engineering',
        detail: 'Build reliable API connectors, background tasks, and notification pipelines.',
      },
      {
        step: '04',
        title: 'Validation & Monitoring',
        detail: 'Test edge cases and add visibility into automated job outcomes.',
      },
    ],
    technologies: ['Python', 'FastAPI', 'Node.js', 'PostgreSQL', 'REST APIs', 'Webhooks'],
    useCases: [
      {
        title: 'Lead & Inquiry Routing',
        scenario:
          'Automatically validating website submissions, storing records, and notifying the right team member.',
      },
      {
        title: 'Operational Reporting & Sync',
        scenario:
          'Synchronizing order, customer, or scheduling records between operational databases and dashboards.',
      },
      {
        title: 'Approval & Notification Pipelines',
        scenario:
          'Triggering multi-step reminders and status updates without manual spreadsheet tracking.',
      },
    ],
    faqs: [
      {
        question: 'What kinds of tasks are best suited for automation?',
        answer:
          'Repetitive, rule-based tasks—such as data synchronization, intake routing, status notifications, and scheduled report generation—deliver immediate time savings.',
      },
      {
        question: 'Can you automate workflows between tools that have APIs or webhooks?',
        answer:
          'Yes. We build custom backend services and webhook handlers that connect disparate platforms reliably.',
      },
      {
        question: 'What happens if an external service temporarily fails during an automated run?',
        answer:
          'We design automations with input validation, clear error logging, and retry-friendly patterns so failures are visible and recoverable.',
      },
    ],
  },
  {
    number: '06',
    slug: 'cloud-infrastructure',
    title: 'Cloud & Infrastructure Management',
    shortDescription:
      'Build and maintain dependable infrastructure that supports modern digital applications.',
    capabilities: [
      'Cloud infrastructure setup',
      'Deployment support',
      'Infrastructure configuration',
      'Scalability planning',
      'Cloud resource management',
    ],
    iconName: 'cloud',
    tagline: 'Structured cloud environments built for dependable application delivery.',
    overview:
      'Even well-written software depends on a clean, properly configured hosting and deployment foundation. We help businesses set up, configure, and manage cloud infrastructure—ensuring your web applications, APIs, and databases run in organized, scalable environments.',
    problemsSolved: [
      'Fragile manual deployments where pushing updates feels risky and unpredictable.',
      'Misconfigured servers, environment variables, or database access settings.',
      'Infrastructure that struggles to keep pace as application traffic or data grows.',
      'Lack of clear separation between development, staging, and production environments.',
    ],
    features: [
      {
        title: 'Structured Environment Setup',
        description:
          'Clean configuration of compute, networking, storage, and database resources.',
      },
      {
        title: 'Repeatable Deployment Workflows',
        description:
          'Streamlined build and release pipelines that reduce manual deployment errors.',
      },
      {
        title: 'Scalability & Resource Planning',
        description:
          'Right-sized infrastructure layouts designed to accommodate growth cleanly.',
      },
      {
        title: 'Configuration & Access Hygiene',
        description:
          'Organized management of environment secrets, domains, SSL, and service boundaries.',
      },
    ],
    approach: [
      {
        step: '01',
        title: 'Workload Assessment',
        detail: 'Review application architecture, traffic patterns, and storage requirements.',
      },
      {
        step: '02',
        title: 'Environment Design',
        detail: 'Plan compute, database, networking, and deployment boundaries.',
      },
      {
        step: '03',
        title: 'Provisioning & Pipeline Setup',
        detail: 'Configure hosting environments and repeatable deployment steps.',
      },
      {
        step: '04',
        title: 'Verification & Handover',
        detail: 'Test deployments, backups, and operational documentation.',
      },
    ],
    technologies: ['Linux', 'Docker', 'PostgreSQL', 'Nginx', 'CI/CD Pipelines', 'Cloud Hosting'],
    useCases: [
      {
        title: 'Full-Stack Application Hosting',
        scenario:
          'Configuring clean production environments for Next.js frontends, FastAPI backends, and PostgreSQL databases.',
      },
      {
        title: 'Deployment Modernization',
        scenario:
          'Moving from ad-hoc manual file uploads to structured, repeatable build and release workflows.',
      },
      {
        title: 'Staging & Production Separation',
        scenario:
          'Setting up isolated test environments so new features are verified safely before going live.',
      },
    ],
    faqs: [
      {
        question: 'Can you help set up cloud hosting for a new web or mobile backend?',
        answer:
          'Yes. We configure hosting environments, reverse proxies, SSL, databases, and deployment pipelines tailored to your application stack.',
      },
      {
        question: 'Do you help organize staging and production environments?',
        answer:
          'Yes. Separating staging and production ensures updates can be verified before reaching live users.',
      },
      {
        question: 'Can you work with our existing cloud account?',
        answer:
          'Yes. We configure and manage infrastructure within your organization’s own cloud accounts so you retain full ownership.',
      },
    ],
  },
  {
    number: '07',
    slug: 'server-monitoring',
    title: 'Server Monitoring & Technical Support',
    shortDescription:
      'Keep your digital systems reliable through monitoring, maintenance and technical assistance.',
    capabilities: [
      'Server monitoring',
      'Performance monitoring',
      'Issue detection',
      'Maintenance support',
      'Technical troubleshooting',
    ],
    iconName: 'activity',
    tagline: 'Proactive visibility and responsive technical support for live systems.',
    overview:
      'Launching software is only the beginning—keeping applications healthy over time requires consistent visibility and timely maintenance. We provide server and performance monitoring, issue detection, routine maintenance, and hands-on technical troubleshooting so your systems stay dependable.',
    problemsSolved: [
      'Finding out a website or API is down only when a customer reports it.',
      'Gradual performance degradation caused by unmonitored resource usage or disk growth.',
      'Security and dependency updates piling up without a clear maintenance routine.',
      'Time lost trying to diagnose unfamiliar server logs or runtime errors under pressure.',
    ],
    features: [
      {
        title: 'Health & Availability Monitoring',
        description:
          'Continuous checks on web endpoints, API services, and server responsiveness.',
      },
      {
        title: 'Resource & Performance Tracking',
        description:
          'Visibility into CPU, memory, disk usage, and response trends before bottlenecks escalate.',
      },
      {
        title: 'Early Issue Detection',
        description:
          'Structured alerting and log inspection to surface anomalies quickly.',
      },
      {
        title: 'Ongoing Maintenance & Troubleshooting',
        description:
          'Dependency updates, bug fixes, and practical engineering assistance when issues arise.',
      },
    ],
    approach: [
      {
        step: '01',
        title: 'Baseline Audit',
        detail: 'Inspect existing servers, logs, and critical application endpoints.',
      },
      {
        step: '02',
        title: 'Monitoring Setup',
        detail: 'Configure health checks, resource metrics, and alert thresholds.',
      },
      {
        step: '03',
        title: 'Maintenance Cadence',
        detail: 'Establish routine update, backup verification, and log review habits.',
      },
      {
        step: '04',
        title: 'Responsive Support',
        detail: 'Investigate incidents systematically and resolve root causes.',
      },
    ],
    technologies: ['Linux', 'System Metrics', 'Log Analysis', 'PostgreSQL', 'Nginx', 'Process Managers'],
    useCases: [
      {
        title: 'Production Web & API Oversight',
        scenario:
          'Keeping business websites, portals, and backend APIs monitored for availability and response health.',
      },
      {
        title: 'Post-Launch Engineering Support',
        scenario:
          'Providing ongoing troubleshooting, dependency updates, and incremental fixes after a platform launches.',
      },
      {
        title: 'Database & Server Health Checks',
        scenario:
          'Tracking storage capacity, memory usage, and error logs to prevent avoidable outages.',
      },
    ],
    faqs: [
      {
        question: 'Can you monitor an existing website or server we already run?',
        answer:
          'Yes. We can review your current hosting setup, add health and resource monitoring, and assist with ongoing maintenance.',
      },
      {
        question: 'What does ongoing technical support include?',
        answer:
          'It covers issue investigation, log analysis, bug fixes, routine maintenance updates, and practical guidance as your system evolves.',
      },
      {
        question: 'Do you support applications that Vira Technologies built as well as existing systems?',
        answer:
          'Yes. We provide post-launch support for platforms we engineer and can also onboard existing web or backend applications after an initial review.',
      },
    ],
  },
]

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICES.find((service) => service.slug === slug)
}
