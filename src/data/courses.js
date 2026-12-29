import aiApplicationImage from '../assets/courses/generative-ai.webp'
import cybersecurityImage from '../assets/courses/cybersecurity.webp'
import vlsiImage from '../assets/courses/vlsi.webp'
import embeddedSystemsImage from '../assets/courses/embedded-systems.webp'
import businessAnalysisImage from '../assets/courses/data-analytics.webp'
import digitalMarketingImage from '../assets/courses/digital-marketing.webp'
import uiUxImage from '../assets/courses/ui-ux.webp'
import sapImage from '../assets/courses/sap.webp'
import gitGithubImage from '../assets/courses/git-github.webp'
import healthcareAnalysisImage from '../assets/courses/healthcare-analysis.webp'

// Tracks and course offerings mirror "Finalized 10 Initial Courses — Domains &
// Specialized Topics". Counts shown on cards are derived from these lists.
export const courseTracks = [
  {
    id: 'engineering',
    label: 'Engineering',
    slugs: ['ai-application', 'cybersecurity', 'vlsi', 'embedded-systems'],
  },
  {
    id: 'management',
    label: 'Management',
    slugs: ['business-analysis', 'digital-marketing', 'ui-ux', 'sap'],
  },
  {
    id: 'bca',
    label: 'BCA',
    slugs: ['git-and-github'],
  },
  {
    id: 'bpharm-life-sciences',
    label: 'B.Pharm & Life Sciences',
    slugs: ['healthcare-analysis'],
  },
]

export const courses = [
  {
    slug: 'ai-application',
    number: '01',
    track: 'Engineering',
    badge: 'Engineering',
    title: 'AI Application',
    summary:
      'Design prompt instructions and build software powered by OpenAI and Claude LLM APIs.',
    intro:
      'Master prompt engineering, structured system instructions, and production integration with modern LLM APIs including OpenAI and Claude.',
    topicsLabel: 'Specialized topics',
    topics: [
      'Prompt Engineering & System Instructions',
      'LLM APIs (OpenAI/Claude)',
    ],
    rolesLabel: null,
    roles: [],
    cardTags: ['Prompt Engineering', 'System Instructions', 'LLM APIs'],
    meta: 'Engineering · 2 specialized topics',
    image: aiApplicationImage,
    imageAlt: 'Abstract 3D AI lettering surrounded by dark neural wave lines',
  },
  {
    slug: 'cybersecurity',
    number: '02',
    track: 'Engineering',
    badge: 'Engineering',
    title: 'Cybersecurity',
    summary:
      'Master networking internals, SIEM tools, phishing and malware triage, and incident response.',
    intro:
      'Build practical defense skills across TCP/IP, OSI, DNS and Linux/Windows internals, Splunk and Microsoft Sentinel SIEM analysis, MITRE ATT&CK, and vulnerability assessment.',
    topicsLabel: 'Specialized topics',
    topics: [
      'Computer Networking (TCP/IP, OSI, DNS) & Linux/Windows Internals',
      'SIEM Tools (Splunk, Microsoft Sentinel) & Log Analysis',
      'Phishing & Malware Triage',
      'MITRE ATT&CK Framework',
      'Incident Response & Vulnerability Assessment',
    ],
    rolesLabel: null,
    roles: [],
    cardTags: ['TCP/IP & OS Internals', 'SIEM & Log Analysis', 'MITRE ATT&CK'],
    meta: 'Engineering · 5 specialized topics',
    image: cybersecurityImage,
    imageAlt: 'A metallic padlock resting on a backlit keyboard',
  },
  {
    slug: 'vlsi',
    number: '03',
    track: 'Engineering',
    badge: 'Engineering',
    title: 'VLSI',
    summary:
      'Design digital CMOS hardware, write Verilog/SystemVerilog, and verify RTL timing.',
    intro:
      'Develop semiconductor engineering depth from digital electronics and CMOS fundamentals through Verilog and SystemVerilog HDL modeling, RTL design, verification, and timing analysis.',
    topicsLabel: 'Specialized topics',
    topics: [
      'Digital Electronics & CMOS Fundamentals',
      'Hardware Description Languages (Verilog / SystemVerilog)',
      'RTL Design, Verification & Timing Analysis',
    ],
    rolesLabel: null,
    roles: [],
    cardTags: ['CMOS Fundamentals', 'Verilog / SystemVerilog', 'RTL & Timing'],
    meta: 'Engineering · 3 specialized topics',
    image: vlsiImage,
    imageAlt: 'Close-up macro of a microchip solder pin array on a dark board',
  },
  {
    slug: 'embedded-systems',
    number: '04',
    track: 'Engineering',
    badge: 'Engineering',
    title: 'Embedded Systems',
    summary:
      'Program ARM Cortex microcontrollers, peripheral buses, and real-time operating systems.',
    intro:
      'Build low-level firmware proficiency with Embedded C on ARM Cortex microcontrollers, serial protocols (UART, SPI, I2C, CAN), and real-time operating systems.',
    topicsLabel: 'Specialized topics',
    topics: [
      'Embedded C & Microcontroller Programming (ARM Cortex)',
      'Communication Protocols (UART, SPI, I2C, CAN) & RTOS',
    ],
    rolesLabel: null,
    roles: [],
    cardTags: ['Embedded C', 'ARM Cortex', 'UART / SPI / I2C / CAN'],
    meta: 'Engineering · 2 specialized topics',
    image: embeddedSystemsImage,
    imageAlt: 'An Arduino microcontroller board with ports, pins, and chips',
  },
  {
    slug: 'business-analysis',
    number: '05',
    track: 'Management',
    badge: 'Management',
    title: 'Business Analysis',
    summary:
      'Translate stakeholder requirements into BRDs, SQL/Excel reports, flowcharts, and Agile sprints.',
    intro:
      'Learn structured requirements gathering (BRD, FRD, User Stories), SQL and Excel business reporting, process flowcharting, and Agile & Scrum delivery workflows.',
    topicsLabel: 'Specialized topics',
    topics: [
      'Requirements Gathering (BRD, FRD, User Stories)',
      'SQL & Excel for Business Reporting',
      'Flowcharting',
      'Agile & Scrum Methodologies',
    ],
    rolesLabel: null,
    roles: [],
    cardTags: ['BRD / FRD', 'SQL & Excel', 'Agile & Scrum'],
    meta: 'Management · 4 specialized topics',
    image: businessAnalysisImage,
    imageAlt: 'Analytics reporting dashboard displaying charts and business KPI metrics',
  },
  {
    slug: 'digital-marketing',
    number: '06',
    track: 'Management',
    badge: 'Management',
    title: 'Digital Marketing',
    summary:
      'Run GA4 attribution, Meta and Google Ads campaigns, SEO/CRO funnels, and Looker dashboards.',
    intro:
      'Build measurable growth capability using Google Analytics 4 and Tag Manager, Meta and Google Ads performance marketing, SEO and CRO, funnel attribution, and Looker Studio.',
    topicsLabel: 'Specialized topics',
    topics: [
      'Google Analytics 4 (GA4) & Google Tag Manager',
      'Performance Marketing (Meta & Google Ads)',
      'SEO & Conversion Rate Optimization (CRO)',
      'Attribution Modeling & Funnel Analysis',
      'Marketing Dashboards (Looker Studio)',
    ],
    rolesLabel: null,
    roles: [],
    cardTags: ['GA4 & GTM', 'Meta & Google Ads', 'SEO & CRO'],
    meta: 'Management · 5 specialized topics',
    image: digitalMarketingImage,
    imageAlt: 'A smartphone displaying digital social platforms',
  },
  {
    slug: 'ui-ux',
    number: '07',
    track: 'Management',
    badge: 'Management',
    title: 'UI/UX',
    summary:
      'Craft accessible digital products from research and Figma prototypes to scalable design systems.',
    intro:
      'Practice modern product design from Design Thinking and user research to information architecture, Figma prototyping, component libraries, and WCAG usability testing.',
    topicsLabel: 'Specialized topics',
    topics: [
      'Design Thinking & User Research',
      'Information Architecture & User Flows',
      'Wireframing & Interactive Prototyping in Figma',
      'Design Systems & Component Libraries',
      'Usability Testing & Accessibility (WCAG)',
    ],
    rolesLabel: null,
    roles: [],
    cardTags: ['Figma Prototyping', 'Design Systems', 'WCAG Testing'],
    meta: 'Management · 5 specialized topics',
    image: uiUxImage,
    imageAlt: 'Designers reviewing paper UI wireframes alongside a Design Thinking laptop screen',
  },
  {
    slug: 'sap',
    number: '08',
    track: 'Management',
    badge: 'Management',
    title: 'SAP',
    summary:
      'Configure SAP S/4HANA FICO, MM, SD modules, O2C/P2P workflows, ABAP/Fiori, and SAP Activate.',
    intro:
      'Understand enterprise ERP operations spanning SAP S/4HANA architecture, core functional modules (FICO, MM, SD), O2C/P2P integration, ABAP and Fiori/BTP basics, and SAP Activate.',
    topicsLabel: 'Specialized topics',
    topics: [
      'SAP S/4HANA Architecture',
      'Core Functional Modules (FICO, MM, SD)',
      'Business Process Integration (Order-to-Cash, Procure-to-Pay)',
      'SAP ABAP & Fiori / BTP Basics',
      'System Configuration, Master Data & Implementation Lifecycle (SAP Activate)',
    ],
    rolesLabel: null,
    roles: [],
    cardTags: ['SAP S/4HANA', 'FICO / MM / SD', 'SAP Activate'],
    meta: 'Management · 5 specialized topics',
    image: sapImage,
    imageAlt: 'Enterprise server racks with structured green and amber network cabling',
  },
  {
    slug: 'git-and-github',
    number: '09',
    track: 'BCA',
    badge: 'BCA',
    title: 'Git and GitHub',
    summary:
      'Master core version control workflows, branching, and collaborative repository management.',
    intro:
      'Build essential software engineering hygiene with core version control and collaborative repository management workflows using Git and GitHub.',
    topicsLabel: 'Specialized topics',
    topics: ['Core version control & repository management track'],
    rolesLabel: null,
    roles: [],
    cardTags: ['Version Control', 'Repositories', 'BCA Track'],
    meta: 'BCA · Core track',
    image: gitGithubImage,
    imageAlt: 'A dark screen displaying a GitHub repository platform interface',
  },
  {
    slug: 'healthcare-analysis',
    number: '10',
    track: 'B.Pharm & Life Sciences',
    badge: 'Life Sciences',
    title: 'Healthcare Analysis',
    summary:
      'Work with clinical data management and Electronic Health Records (EHR) systems.',
    intro:
      'Tailored for B.Pharm and life sciences learners stepping into clinical data analysis—focusing on Clinical Data Management and Electronic Health Records (EHR).',
    topicsLabel: 'Specialized topics',
    topics: ['Clinical Data Management & Electronic Health Records (EHR)'],
    rolesLabel: null,
    roles: [],
    cardTags: ['Clinical Data', 'EHR Systems', 'Life Sciences'],
    meta: 'B.Pharm & Life Sciences · Core track',
    image: healthcareAnalysisImage,
    imageAlt: 'A teal stethoscope resting beside a clinician typing on a silver laptop',
  },
]

export const featuredCourses = courses.slice(0, 3)
