/**
 * ============================================================================
 * I Design and Create — Central Site Configuration
 * ============================================================================
 * Edit contact details, social links, services, sub-services, and about copy here.
 * To adjust brand colours (#0A2533, #0F4C5C, #3FA37A), edit /src/index.css.
 * Place your company logo at /public/logo.png.
 * ============================================================================
 */

export const siteConfig = {
  brandName: 'I Design and Create',
  tagline: 'Design. Create. Secure.',
  heroIntro:
    'Creative graphic design tailored to make your brand memorable—backed by dependable cybersecurity, web development, networking, and IT support.',

  contact: {
    // Primary WhatsApp number for quotations
    whatsappDisplay: '0763299696',
    // If international visitors contact you, prepend your country code without '+' (e.g. '260763299696')
    whatsappNumber: '0763299696',
    whatsappDefaultMessage:
      'Hello, I would like a quotation for one of your services.',
    // Replace with your business email address (e.g. 'info@idesignandcreate.com')
    email: 'TODO',
  },

  socials: {
    // Replace placeholders with your actual profile URLs
    instagram: 'TODO',
    facebook: 'TODO',
    tiktok: 'TODO',
  },

  graphicDesignSubServices: [
    {
      id: 'logos',
      title: 'Logos',
      summary:
        'Custom brand marks, wordmarks, and clean identity systems crafted for clarity across print and digital platforms.',
    },
    {
      id: 'business-cards',
      title: 'Business Cards',
      summary:
        'Single or double-sided print-ready business cards designed with crisp typography and balanced layout.',
    },
    {
      id: 'flyers',
      title: 'Flyers',
      summary:
        'Attention-grabbing promotional flyers and handouts built to communicate offers, events, and services clearly.',
    },
    {
      id: 'brochures',
      title: 'Brochures',
      summary:
        'Bi-fold, tri-fold, and multi-panel brochures structured to present your products and services professionally.',
    },
    {
      id: 'receipt-books',
      title: 'Receipt Books',
      summary:
        'Branded receipt, invoice, and quotation book layouts prepared accurately for commercial printing.',
    },
    {
      id: 'posters',
      title: 'Posters',
      summary:
        'High-impact posters for storefronts, events, announcements, and indoor or outdoor display.',
    },
    {
      id: 'company-profiles',
      title: 'Company Profiles',
      summary:
        'Structured corporate profile booklets and digital PDFs that introduce your business with confidence.',
    },
    {
      id: 'social-media-graphics',
      title: 'Social Media Graphics',
      summary:
        'Cohesive post templates, banners, and promotional graphics sized for modern social feeds.',
    },
  ],

  services: {
    sectionIntro:
      'Graphic design is at the heart of what we do, complemented by practical technical services to build, connect, and protect your business.',
    featured: {
      id: 'graphic-design',
      title: 'Graphic Design',
      summary:
        'Brand identity and print-ready visual materials designed for consistency, legibility, and strong impact.',
      description:
        'Explore our full range of graphic design deliverables—from custom logos and business cards to flyers, brochures, receipt books, posters, and company profiles.',
      highlights: [
        'Logos & Brand Identity',
        'Business Cards & Stationery',
        'Flyers, Posters & Brochures',
        'Receipt Books & Company Profiles',
      ],
    },
    secondary: [
      {
        id: 'cybersecurity',
        title: 'Cybersecurity',
        summary:
          'Practical security assessments, endpoint protection, and safe configuration to safeguard your devices, accounts, and business data.',
      },
      {
        id: 'web-development',
        title: 'Web Development',
        summary:
          'Modern, responsive websites engineered to load fast on mobile phones and present your business clearly online.',
      },
      {
        id: 'software-installation',
        title: 'Software Installation',
        summary:
          'Clean operating system setup, essential business applications, drivers, and workstation readiness.',
      },
      {
        id: 'networking-equipment-setup',
        title: 'Networking Equipment Setup',
        summary:
          'Reliable installation and configuration of routers, Wi-Fi access points, switches, and office local networks.',
      },
      {
        id: 'it-consultation',
        title: 'IT Consultation',
        summary:
          'Honest, practical guidance on hardware choices, software workflows, upgrades, and technical planning.',
      },
    ],
  },

  about: {
    headline: 'Creative visual craft paired with dependable technology.',
    lead: 'I Design and Create is a multidisciplinary studio built around clear graphic design and practical technical support.',
    storyParagraphs: [
      'Every growing business needs two essentials to move forward with confidence: a strong visual identity that communicates clearly, and reliable technology that keeps daily work running smoothly.',
      'At I Design and Create, graphic design leads our work—helping organisations present themselves professionally through logos, business cards, flyers, brochures, receipt books, posters, and company profiles. Alongside our creative studio, we provide hands-on cybersecurity, web development, software installation, networking equipment setup, and IT consultation so clients can rely on one thoughtful team.',
    ],
    values: [
      {
        title: 'Purposeful Design',
        description:
          'Every layout, colour, and typeface is chosen to make your message easy to read and memorable.',
      },
      {
        title: 'Tailored Quotations',
        description:
          'Every project has different specifications. We prepare clear, custom quotations based on your exact requirements.',
      },
      {
        title: 'Security-Minded Setup',
        description:
          'From websites to office networks and workstations, sound security practices guide our technical decisions.',
      },
      {
        title: 'Direct Communication',
        description:
          'Reach us quickly via WhatsApp or email for straightforward updates and responsive support.',
      },
    ],
  },

  workflow: [
    {
      step: '01',
      title: 'Tell Us What You Need',
      description:
        'Select any service or graphic design item and send a quick quotation request on WhatsApp or by email.',
    },
    {
      step: '02',
      title: 'Receive Your Quotation',
      description:
        'We review your specifications—print formats, quantities, or technical scope—and share a tailored quotation.',
    },
    {
      step: '03',
      title: 'Design & Implementation',
      description:
        'We craft your visual materials or configure your website, software, network, and security setup.',
    },
    {
      step: '04',
      title: 'Review & Handover',
      description:
        'You review the finished work, and we deliver print-ready files or tested systems ready for everyday use.',
    },
  ],
};
