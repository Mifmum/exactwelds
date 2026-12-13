import serviceMobileWelding from '../../assets/gallery/service-mobile-welding.jpg';
import trailerGussetAfterWelded from '../../assets/gallery/trailer-gusset-after-welded.jpg';
import truckFrameAfterComplete from '../../assets/gallery/truck-frame-after-complete.jpg';
import imgSkidSteer from '../../assets/gallery/img-skid-steer.jpg';
import skegAfterRepaired from '../../assets/gallery/skeg-after-repaired.jpg';
import stainlessFlangeWeldment from '../../assets/gallery/stainless-flange-weldment.jpg';
import precisionMiterWeld from '../../assets/gallery/precision-miter-weld.jpg';
import imgHandrail from '../../assets/gallery/img-handrail.jpg';
import imgDamagedBumper from '../../assets/gallery/img-damaged-bumper.jpg';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  image: string;
}

export interface CoreServiceSummary {
  id: string;
  title: string;
  summary: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqGroup {
  title: string;
  items: FaqItem[];
}

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

export interface ValuePropItem {
  icon: 'truck' | 'shield' | 'tag';
  title: string;
  description: string;
}

export interface OperatingPrincipleItem {
  number: string;
  title: string;
  description: string;
}

export interface SiteConfig {
  company: {
    name: string;
    nameFirst: string;
    nameAccent: string;
    tagline: string;
    url: string;
    ogImage: string;
    priceRange: string;
    licensedBadge: string;
    heroBadge: string;
    heroHeadlineLine1: string;
    heroHeadlineLine2: string;
    heroSubheadline: string;
    serviceTypeLabel: string;
    proofEyebrow: string;
    proofHeading: string;
    proofBody: string;
    servicesHeroIntro: string;
    commercialAudienceCopy: string;
    residentialAudienceCopy: string;
    workIntroCopy: string;
  };
  owner: {
    firstName: string;
    fullName: string;
    jobTitle: string;
  };
  contact: {
    phone: string;
    phoneE164: string;
    email: string;
    hours: string;
    shortHours: string;
    openingHours: {
      days: string[];
      opens: string;
      closes: string;
    };
  };
  location: {
    city: string;
    state: string;
    stateCode: string;
    country: string;
    primaryRegion: string;
    shortRegion: string;
    regionShortName: string;
    regionFullName: string;
    serviceRadius: string;
    faqServiceRadius: string;
    extendedRegions: string;
    mobileCoverageIntro: string;
    cities: string[];
    geo: {
      latitude: number;
      longitude: number;
    };
  };
  credentials: {
    bbbLabel: string;
    bbbAccreditedSince: string;
    bbbAccreditedDisplay: string;
    bbbAccreditedMonthYear: string;
    bbbRating: string;
    bbbProfileUrl: string;
    awsTitle: string;
    awsDetail: string;
    awsRoleBadge: string;
    insuranceTitle: string;
    insuranceDetail: string;
    licensedStatus: string;
  };
  social: {
    facebook: string;
    facebookReviews: string;
    googleReviews: string;
    bbbReviews: string;
  };
  seo: {
    defaultKeywords: string;
    pages: {
      home: { title: string; description: string };
      services: { title: string; description: string };
      work: { title: string; description: string };
      about: { title: string; description: string };
      reviews: { title: string; description: string };
      faq: { title: string; description: string };
      quote: { title: string; description: string };
    };
  };
  trustBar: {
    bbbBadgeLabel: string;
    items: string[];
  };
  valueProps: ValuePropItem[];
  coreServices: CoreServiceSummary[];
  services: ServiceItem[];
  operatingPrinciples: {
    heading: string;
    intro: string;
    items: OperatingPrincipleItem[];
  };
  whyChooseUs: { title: string; description: string }[];
  capabilities: { label: string; value: string }[];
  faq: {
    updatedYear: string;
    groups: FaqGroup[];
    serviceAreaCards: { eyebrow: string; question: string; answer: string }[];
    schedulingCards: { title: string; description: string }[];
    ctaDescription: string;
  };
  quoteForm: {
    jobTypes: SelectOption[];
    materials: SelectOption[];
    urgencyOptions: SelectOption[];
    serviceToJobType: Record<string, string>;
    responseTimeText: string;
    emailSubjectPrefix: string;
  };
}

export const TRADE_PRESETS = {
  exactWelds: {
    company: {
      name: 'Exact Welds',
      nameFirst: 'Exact',
      nameAccent: 'Welds',
      tagline:
        'Technical precision and structural mastery. High-end welding solutions for industrial and architectural projects.',
      url: 'https://exactwelds.net',
      ogImage: '/og-image.jpg',
      priceRange: '$$',
      licensedBadge: 'Licensed & Insured',
      heroBadge: 'AWS CERTIFIED • NW OHIO & SE MICHIGAN',
      heroHeadlineLine1: 'MOBILE WELDING FOR',
      heroHeadlineLine2: 'NW OHIO & SE MICHIGAN',
      heroSubheadline:
        'Repair, fabrication, and custom metalwork — we bring the shop to you. Industrial-grade structural welds delivered right to your driveway, yard, or job site.',
      serviceTypeLabel: 'FULLY MOBILE RIG',
      proofEyebrow: 'THE EXACT DIFFERENCE',
      proofHeading: 'BUILT ON TECHNICAL PRECISION',
      proofBody:
        "Founded by Zack Miller, Exact Welds is built on rigorous AWS structural standards and honest American craftsmanship. We don't just patch things up — we make sure every joint holds up to the job it was built for.",
      servicesHeroIntro:
        'Serving Toledo, Northwest Ohio, and Southeast Michigan. We specialize in complex metallurgical challenges, from critical structural repairs to custom fabrication.',
      commercialAudienceCopy:
        'Fleet maintenance, heavy equipment repairs, OSHA handrails, and structural site work for NW Ohio & SE Michigan businesses.',
      residentialAudienceCopy:
        'Need a trailer tongue reinforced, mower deck patched, or fence gate repaired? No job is too small for our mobile shop.',
      workIntroCopy:
        'Real field repairs, chassis rebuilds, and custom fabrications across Northwest Ohio and Southeast Michigan. Tap any project to inspect full uncropped welds and step-by-step build photos.',
    },
    owner: {
      firstName: 'Zack',
      fullName: 'Zack Miller',
      jobTitle: 'Owner & Lead Welder',
    },
    contact: {
      phone: '567-298-2593',
      phoneE164: '+15672982593',
      email: 'zacksmiller@gmail.com',
      hours: 'Mon-Fri 7:00a-6:00p, Sat by appointment',
      shortHours: 'Mon-Fri: 7am - 6pm',
      openingHours: {
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '07:00',
        closes: '18:00',
      },
    },
    location: {
      city: 'Toledo',
      state: 'Ohio',
      stateCode: 'OH',
      country: 'US',
      primaryRegion: 'Northwest Ohio & Southeast Michigan',
      shortRegion: 'NW Ohio & SE Michigan',
      regionShortName: 'NW Ohio & SE Michigan',
      regionFullName: 'Northwest Ohio & Southeast Michigan',
      serviceRadius: '60-mile radius',
      faqServiceRadius: '60 miles',
      extendedRegions: 'Michigan, Ohio, and Indiana',
      mobileCoverageIntro:
        'Based in Toledo right on the Michigan border, I serve a 60-mile radius across Northwest Ohio and Southeast Michigan with a fully equipped mobile rig. We bring the shop to you.',
      cities: [
        'Toledo, OH',
        'Perrysburg, OH',
        'Maumee, OH',
        'Sylvania, OH',
        'Monroe, MI',
        'Temperance, MI',
        'Oregon, OH',
        'Rossford, OH',
        'Lambertville, MI',
        'Dundee, MI',
        'Adrian, MI',
        'Holland, OH',
      ],
      geo: {
        latitude: 41.6528,
        longitude: -83.5379,
      },
    },
    credentials: {
      bbbLabel: 'BBB Accredited',
      bbbAccreditedSince: '2026-03-12',
      bbbAccreditedDisplay: 'March 12, 2026',
      bbbAccreditedMonthYear: 'March 2026',
      bbbRating: 'A+ Industry Rating',
      bbbProfileUrl:
        'https://www.bbb.org/us/oh/toledo/profile/welding/exact-welds-mobile-welding-0422-211020886/customer-reviews',
      awsTitle: 'AWS CERTIFIED',
      awsDetail: 'American Welding Society Structural Steel Certified',
      awsRoleBadge: 'AWS CERTIFIED WELDER',
      insuranceTitle: '$2M GENERAL LIABILITY',
      insuranceDetail: 'Full comprehensive insurance for any job site',
      licensedStatus: 'Fully Insured & Licensed',
    },
    social: {
      facebook: 'https://www.facebook.com/exactwelds',
      facebookReviews: 'https://www.facebook.com/exactwelds/reviews',
      googleReviews:
        'https://www.google.com/search?q=Exact+Welds#lrd=0x4fa24c4bc103f4db:0x1372ca3d541120dd,3,,,,',
      bbbReviews:
        'https://www.bbb.org/us/oh/toledo/profile/welding/exact-welds-mobile-welding-0422-211020886/customer-reviews',
    },
    seo: {
      defaultKeywords:
        'mobile welding service, welder near me, Toledo welding, Southeast Michigan welding, Monroe MI mobile welder, Michigan mobile welding, structural repair, fabrication, Northwest Ohio, Maumee welding, Perrysburg mobile welder, Temperance MI welding, agricultural equipment repair, trailer welding repair, stainless steel welding Toledo, aluminum welding services, fix broken metal, welding repair, mobile welder, welding service near me, welders for hire, metal repair service',
      pages: {
        home: {
          title: 'Mobile Welder in Toledo, NW Ohio & SE Michigan | Exact Welds',
          description:
            'Looking for a reliable mobile welder near you? Exact Welds provides mobile welding repair, custom fabrication, and structural steel services across Toledo, Northwest Ohio, and Southeast Michigan. Free quotes — call 567-298-2593.',
        },
        services: {
          title:
            'Mobile Welding Services in NW Ohio & SE Michigan | Structural Repair & Fabrication | Exact Welds',
          description:
            'Exact Welds provides expert mobile welding services across Toledo, Northwest Ohio, and Southeast Michigan. Structural repair, custom fabrication, trailer repair, aluminum & stainless welding.',
        },
        work: {
          title:
            'Our Work - Welding Portfolio | NW Ohio & SE Michigan | Exact Welds',
          description:
            'Recent mobile welding, structural repair, and custom fabrication projects from Exact Welds across Toledo, Northwest Ohio, and Southeast Michigan. Trucks, trailers, marine skegs, and heavy equipment.',
        },
        about: {
          title:
            'About Exact Welds | Mobile Welder for NW Ohio & SE Michigan | Zack Miller',
          description:
            'Meet Zack Miller, owner of Exact Welds — AWS-certified mobile welder serving Toledo, Northwest Ohio, and Southeast Michigan for structural repair and custom fabrication.',
        },
        reviews: {
          title:
            'Verified Welding Reviews | NW Ohio & SE Michigan | Exact Welds',
          description:
            'Read verified customer reviews for Exact Welds, BBB Accredited mobile welder serving Toledo, Northwest Ohio, and Southeast Michigan.',
        },
        faq: {
          title:
            'Welding FAQ | Mobile Welder in NW Ohio & SE Michigan | Exact Welds',
          description:
            'Frequently asked questions about Exact Welds mobile welding across Toledo, Northwest Ohio, and Southeast Michigan — service radius, pricing, processes, and scheduling.',
        },
        quote: {
          title:
            'Get a Free Welding Quote | NW Ohio & SE Michigan | Exact Welds',
          description:
            'Request a free quote for mobile welding, structural repair, or custom fabrication in Toledo, Northwest Ohio, and Southeast Michigan. Fast 24-hour responses.',
        },
      },
    },
    trustBar: {
      bbbBadgeLabel: 'BBB Accredited Business',
      items: [
        'Fully Insured',
        'Mobile Service — We Come To You',
        'Serving NW Ohio & SE Michigan',
      ],
    },
    valueProps: [
      {
        icon: 'truck',
        title: 'WE COME TO YOU',
        description:
          'No need to haul heavy trailers or equipment. We bring full shop welding capabilities directly to your site, with emergency response available.',
      },
      {
        icon: 'shield',
        title: 'BUILT TO LAST',
        description:
          'AWS-certified structural welds that hold up under real loads. We prep to bare metal and weld for penetration — never quick patches.',
      },
      {
        icon: 'tag',
        title: 'HONEST PRICING',
        description:
          'Clear upfront estimates and no hidden fees. Send a quick photo of the job and get a straight quote back within 24 hours.',
      },
    ],
    coreServices: [
      {
        id: 'trailer-repair',
        title: 'TRAILER REPAIR',
        summary:
          'Structural frame repairs, axle hangers, couplers, decks, and gate hinges for utility and heavy-haul trailers.',
      },
      {
        id: 'truck-vehicle',
        title: 'TRUCK & VEHICLE BODY',
        summary:
          'Bumper and chassis reinforcement, custom propane/tool racks, and DOT-ready fleet body repairs.',
      },
      {
        id: 'equipment-machinery',
        title: 'EQUIPMENT & MACHINERY',
        summary:
          'On-site crack repair, wear plates, and bucket reinforcement for skid steers, excavators, and farm equipment.',
      },
      {
        id: 'aluminum-welding',
        title: 'ALUMINUM & STAINLESS',
        summary:
          'Clean aluminum and stainless welding for marine components, utility bodies, commercial kitchens, and tanks.',
      },
      {
        id: 'railings-gates',
        title: 'RAILINGS & GATES',
        summary:
          'OSHA-compliant industrial handrails, security gates, and residential ironwork built to last.',
      },
      {
        id: 'custom-fabrication',
        title: 'CUSTOM FABRICATION',
        summary:
          'Heavy brackets, mounts, dock hardware, and one-off metal assemblies built straight from your specs.',
      },
    ],
    services: [
      {
        id: 'mobile-welding',
        title: 'MOBILE WELDING REPAIR',
        description:
          'Bringing industrial-grade welding directly to your location. Our fully equipped mobile rigs are prepared for emergency structural repairs or scheduled maintenance without the need for hauling equipment.',
        bullets: [
          'Emergency structural frame repair and reinforcement',
          'On-site heavy equipment bucket and arm crack repair',
          'Fixed structure and agricultural equipment maintenance',
        ],
        image: serviceMobileWelding,
      },
      {
        id: 'trailer-repair',
        title: 'TRAILER REPAIR',
        description:
          'Complete overhaul and structural restoration for utility, dump, RV, and commercial trailers. We focus on DOT compliance and long-term durability for heavy-haul conditions.',
        bullets: [
          'Axle replacement and leaf-spring hanger gusset reinforcement',
          'Jack, coupler, and safety chain installation',
          'Deck replacement and cross-member reinforcement',
        ],
        image: trailerGussetAfterWelded,
      },
      {
        id: 'truck-vehicle',
        title: 'TRUCK AND VEHICLE BODY',
        description:
          'Structural reinforcement and custom fabrication for work trucks, fleet vehicles, and specialized rigs. Every weld meets DOT and safety compliance standards.',
        bullets: [
          'Frame rail splicing, fishplating, and chassis boxing',
          'Custom toolbox, propane rack, and bumper mounts',
          'Rust repair and body panel replacement',
        ],
        image: truckFrameAfterComplete,
      },
      {
        id: 'equipment-machinery',
        title: 'EQUIPMENT AND MACHINERY',
        description:
          'Hardfacing, wear plate replacement, and structural repair for construction, agricultural, and industrial equipment. Fast turnaround to minimize downtime.',
        bullets: [
          'Excavator and skid steer bucket crack repair',
          'Wear plate and cutting edge replacement',
          'Hydraulic cylinder mount repair',
        ],
        image: imgSkidSteer,
      },
      {
        id: 'aluminum-welding',
        title: 'ALUMINUM WELDING',
        description:
          'Precision aluminum welding for marine, automotive, and fabrication applications. We handle thin sheet through cast aluminum lower units and structural plate.',
        bullets: [
          'Marine outdrive skegs, fuel tanks, and hull repair',
          'Aluminum trailer and utility body work',
          'Custom aluminum bracket fabrication',
        ],
        image: skegAfterRepaired,
      },
      {
        id: 'stainless-steel',
        title: 'STAINLESS STEEL WELDING',
        description:
          'Sanitary, food-grade, and architectural stainless welding with back-purged processes for code-compliant results. Suitable for commercial kitchens, railings, and pipeline work.',
        bullets: [
          'Pipe-to-flange weldments and tank repairs',
          'Architectural railings and guards',
          'Chemical-resistant enclosures',
        ],
        image: stainlessFlangeWeldment,
      },
      {
        id: 'custom-fabrication',
        title: 'CUSTOM FABRICATION',
        description:
          'Engineering custom solutions from raw steel, aluminum, and stainless. From blueprint to final finish, we execute one-off prototypes or production runs with absolute accuracy.',
        bullets: [
          'Custom brackets, mounts, and structural supports',
          'Specialized industrial tooling and workstations',
          'Marine-grade components and mounting solutions',
        ],
        image: precisionMiterWeld,
      },
      {
        id: 'railings-gates',
        title: 'RAILINGS AND GATES',
        description:
          'Ornamental and functional railings, gates, and guard rails for residential, commercial, and industrial sites. Built to code and built to last.',
        bullets: [
          'Custom driveway and security gates',
          'Handrails and guard rails to OSHA spec',
          'Decorative fence and ornamental work',
        ],
        image: imgHandrail,
      },
      {
        id: 'cutting-drilling',
        title: 'CUTTING AND DRILLING',
        description:
          'Precision plasma cutting, oxy-fuel cutting, and metal drilling services for raw material prep and on-site modifications.',
        bullets: [
          'Plasma and oxy-fuel plate cutting',
          'Precision hole drilling and reaming',
          'On-site modification and fitting',
        ],
        image: imgDamagedBumper,
      },
    ],
    operatingPrinciples: {
      heading: 'THE CODE I WORK BY',
      intro:
        'In this industry, your reputation is only as strong as your last weld. I operate on four core principles that define every project.',
      items: [
        {
          number: '01',
          title: 'ABSOLUTE QUALITY',
          description:
            'We don\'t do "temporary fixes." If it\'s not structural, secure, and clean, it\'s not finished.',
        },
        {
          number: '02',
          title: 'TOTAL HONESTY',
          description:
            'Transparent pricing and realistic timelines. No hidden fees, no technical jargon to hide the truth.',
        },
        {
          number: '03',
          title: 'SHOWING UP',
          description:
            "When I say I'll be there at 8:00 AM, the rig is idling in your driveway at 7:55 AM.",
        },
        {
          number: '04',
          title: 'STANDING BEHIND IT',
          description:
            "If there's an issue with my work, I'm back on site to fix it. No questions asked.",
        },
      ],
    },
    whyChooseUs: [
      { title: 'ON-TIME SERVICE', description: 'We respect your schedule.' },
      { title: 'FAIR PRICING', description: 'No hidden fees, just honest work.' },
      { title: 'LOCAL EXPERTS', description: 'A team that knows the community.' },
    ],
    capabilities: [
      { label: 'PROCEDURES', value: 'MIG / Stick' },
      { label: 'COMPLIANCE', value: 'ASTM Certified' },
      { label: 'MAX THICKNESS', value: '2.5" Plate' },
      { label: 'MOBILITY', value: 'Full Field Unit' },
    ],
    faq: {
      updatedYear: '2026',
      groups: [
        {
          title: 'CAPABILITIES',
          items: [
            {
              question: 'What welding processes does Exact Welds specialize in?',
              answer:
                'Exact Welds provides technical expertise in MIG (GMAW) and Stick (SMAW) welding. Our primary focus is on precision aluminum, stainless steel, and high-carbon steel fabrications for residential and commercial clients across Northwest Ohio and Southeast Michigan.',
            },
            {
              question: 'Are you AWS certified for structural work?',
              answer:
                'Yes. Our lead technicians are AWS D1.1 Certified. Every weld performed by Exact Welds adheres to rigorous ASTM standards to ensure maximum structural integrity and safety for our Ohio and Michigan customers.',
            },
            {
              question: 'Can you handle mobile or on-site welding projects?',
              answer:
                'Absolutely. Exact Welds maintains a fully equipped mobile welding unit capable of field repairs and on-site installations across Toledo, Northwest Ohio, and Southeast Michigan.',
            },
            {
              question: 'Can you weld aluminum and stainless on-site?',
              answer:
                'Yes. Our mobile rig carries the shielding gas and filler stock needed for both aluminum and stainless jobs throughout Northwest Ohio and Southeast Michigan.',
            },
            {
              question: 'Can you send me a quote from a photo?',
              answer:
                'Yes. Upload photos in our quote form and Exact Welds will return a preliminary estimate for most NW Ohio and SE Michigan jobs within 24 hours.',
            },
          ],
        },
        {
          title: 'PRICING',
          items: [
            {
              question: 'How do you calculate job estimates?',
              answer:
                'Exact Welds provides transparent estimates based on material cost, labor hours, and job complexity. Most quotes include a clear breakdown before we begin.',
            },
            {
              question: 'Is there a minimum project fee?',
              answer:
                'Yes. Exact Welds maintains a minimum service call fee to cover mobilization of the mobile rig across Northwest Ohio and Southeast Michigan. The minimum is waived for repeat commercial customers.',
            },
            {
              question: 'Do you offer emergency repair pricing?',
              answer:
                'Yes. Emergency welding across Toledo, Northwest Ohio, and Southeast Michigan is quoted on a priority basis with a same-day response fee.',
            },
            {
              question: 'Do you offer financing or payment plans?',
              answer:
                'Yes. Exact Welds works with local financing partners for qualifying projects across Northwest Ohio and Southeast Michigan. Ask for details when requesting your quote.',
            },
          ],
        },
      ],
      serviceAreaCards: [
        {
          eyebrow: 'COVERAGE',
          question: 'WHAT IS YOUR PRIMARY SERVICE RADIUS?',
          answer:
            'Exact Welds is based in Toledo, OH right on the Michigan border. Our primary 60-mile service radius covers Northwest Ohio (Toledo, Maumee, Perrysburg, Sylvania, Oregon) and Southeast Michigan (Monroe, Temperance, Lambertville, Dundee, Adrian).',
        },
        {
          eyebrow: 'DISTANCE',
          question: 'DO YOU TRAVEL OUTSIDE YOUR PRIMARY RADIUS?',
          answer:
            'For larger commercial, fleet, or industrial projects, we travel deeper into Michigan, Ohio, and Indiana. Travel fees are calculated transparently based on mileage from Toledo.',
        },
      ],
      schedulingCards: [
        {
          title: 'LEAD TIMES',
          description:
            'Standard shop lead times are 7-10 business days for most fabrications.',
        },
        {
          title: 'RUSH ORDERS',
          description:
            'Expedited service (48-hour turnaround) is available for critical manufacturing components.',
        },
        {
          title: 'CONSULTATIONS',
          description:
            'Schedule an on-site or shop technical consultation via our online quote form.',
        },
      ],
      ctaDescription:
        'Contact Exact Welds today for a detailed assessment of your repair or custom fabrication project anywhere in Northwest Ohio or Southeast Michigan.',
    },
    quoteForm: {
      jobTypes: [
        { value: 'repair', label: 'Repair' },
        { value: 'trailer', label: 'Trailer repair' },
        { value: 'truck', label: 'Truck/vehicle' },
        { value: 'equipment', label: 'Equipment repair' },
        { value: 'gate', label: 'Gate/railing/fence' },
        { value: 'brackets', label: 'Brackets/mounts' },
        { value: 'fabrication', label: 'Custom fabrication' },
        { value: 'other', label: 'Other' },
      ],
      materials: [
        { value: 'steel', label: 'Steel' },
        { value: 'aluminum', label: 'Aluminum' },
        { value: 'stainless', label: 'Stainless' },
        { value: 'unsure', label: 'Not sure' },
      ],
      urgencyOptions: [
        { value: 'emergency', label: 'Emergency' },
        { value: 'this-week', label: 'This week' },
        { value: 'this-month', label: 'This month' },
        { value: 'flexible', label: 'Flexible / Planning ahead' },
      ],
      serviceToJobType: {
        'mobile-welding': 'repair',
        'trailer-repair': 'trailer',
        'truck-vehicle': 'truck',
        'equipment-machinery': 'equipment',
        'aluminum-welding': 'fabrication',
        'stainless-steel': 'fabrication',
        'custom-fabrication': 'fabrication',
        'railings-gates': 'gate',
        'cutting-drilling': 'other',
        repair: 'repair',
        trailer: 'trailer',
        truck: 'truck',
        equipment: 'equipment',
        gate: 'gate',
        brackets: 'brackets',
        fabrication: 'fabrication',
        other: 'other',
      },
      responseTimeText: '24 hours',
      emailSubjectPrefix: 'Exact Welds Quote Request',
    },
  },

  mobileMechanic: {
    company: {
      name: 'Apex Diesel',
      nameFirst: 'Apex',
      nameAccent: 'Diesel',
      tagline:
        'Certified mobile auto and heavy diesel repair brought straight to your driveway, lot, or roadside breakdown.',
      url: 'https://apexdieselmobile.com',
      ogImage: '/og-image.jpg',
      priceRange: '$$',
      licensedBadge: 'ASE Certified & Insured',
      heroBadge: 'ASE MASTER TECH • COLUMBUS & CENTRAL OHIO',
      heroHeadlineLine1: 'MOBILE AUTO & DIESEL IN',
      heroHeadlineLine2: 'CENTRAL OHIO',
      heroSubheadline:
        'Skip the tow truck and shop markup. Dealer-level diagnostics, brake jobs, alternators, and heavy diesel fleet repairs performed on site.',
      serviceTypeLabel: 'MOBILE SERVICE TRUCK',
      proofEyebrow: 'THE APEX DIFFERENCE',
      proofHeading: 'DEALER DIAGNOSTICS WITHOUT THE TOW',
      proofBody:
        'Founded by Marcus Vance, Apex Diesel pairs OEM-grade scan tools with 15+ years of gas and heavy diesel experience. We diagnose the root cause right the first time—no parts cannon, no tow bill.',
      servicesHeroIntro:
        "Central Ohio's trusted mobile auto and diesel mechanic. From daily drivers to Class 8 commercial rigs, we bring a full service bay to your location.",
      commercialAudienceCopy:
        'Preventive fleet PMs, DOT inspections, DEF/DPF diagnostics, and emergency roadside diesel service for local contractors.',
      residentialAudienceCopy:
        'Dead starter in the driveway, squealing brakes, or check-engine light before a road trip? We fix it while you stay home.',
      workIntroCopy:
        'Real on-site repairs, fleet overhauls, and roadside rescues across Columbus and Central Ohio.',
    },
    owner: {
      firstName: 'Marcus',
      fullName: 'Marcus Vance',
      jobTitle: 'Owner & Master ASE Technician',
    },
    contact: {
      phone: '614-555-0194',
      phoneE164: '+16145550194',
      email: 'dispatch@apexdieselmobile.com',
      hours: 'Mon-Sat 6:30a-7:00p, 24/7 Roadside Emergency',
      shortHours: 'Mon-Sat: 6:30am - 7pm',
      openingHours: {
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '06:30',
        closes: '19:00',
      },
    },
    location: {
      city: 'Columbus',
      state: 'Ohio',
      stateCode: 'OH',
      country: 'US',
      primaryRegion: 'Columbus and Central Ohio',
      shortRegion: 'Columbus & Central OH',
      regionShortName: 'Central OH',
      regionFullName: 'Central Ohio',
      serviceRadius: '50-mile radius',
      faqServiceRadius: '50+ miles',
      extendedRegions: 'Dayton, Newark, and Zanesville corridors',
      mobileCoverageIntro:
        'Operating out of Columbus with a fully stocked service body truck, I cover a 50-mile radius for driveway, jobsite, and highway calls.',
      cities: [
        'Columbus',
        'Dublin',
        'Westerville',
        'Grove City',
        'Hilliard',
        'Gahanna',
        'Reynoldsburg',
        'Delaware',
      ],
      geo: {
        latitude: 39.9612,
        longitude: -82.9988,
      },
    },
    credentials: {
      bbbLabel: 'BBB Accredited',
      bbbAccreditedSince: '2024-05-01',
      bbbAccreditedDisplay: 'May 1, 2024',
      bbbAccreditedMonthYear: 'May 2024',
      bbbRating: 'A+ Industry Rating',
      bbbProfileUrl: 'https://www.bbb.org',
      awsTitle: 'ASE MASTER CERTIFIED',
      awsDetail: 'Automotive (A1-A8) & Medium/Heavy Truck Diesel (T2-T8)',
      awsRoleBadge: 'ASE MASTER TECHNICIAN',
      insuranceTitle: '$2M GARAGE LIABILITY',
      insuranceDetail: 'Full commercial roadside and on-property coverage',
      licensedStatus: 'ASE Certified & Fully Insured',
    },
    social: {
      facebook: 'https://www.facebook.com',
      facebookReviews: 'https://www.facebook.com',
      googleReviews: 'https://www.google.com',
      bbbReviews: 'https://www.bbb.org',
    },
    seo: {
      defaultKeywords:
        'mobile mechanic Columbus, mobile diesel repair, roadside truck repair Central Ohio, mobile brake repair, fleet maintenance Columbus OH, no-start diagnostics',
      pages: {
        home: {
          title: 'Mobile Auto & Diesel Mechanic in Columbus, OH | Apex Diesel',
          description:
            'ASE Master mobile mechanic for cars, light trucks, and heavy diesel fleets in Columbus & Central Ohio. We come to you. Call 614-555-0194.',
        },
        services: {
          title: 'Mobile Auto & Diesel Repair Services | Apex Diesel Columbus',
          description:
            'On-site diagnostics, brakes, starters, alternators, diesel DPF/DEF repair, and fleet PM service across Central Ohio.',
        },
        work: {
          title: 'Recent Repairs & Fleet Projects | Apex Diesel Mobile Mechanic',
          description:
            'See real mobile auto and diesel field repairs completed on site across Columbus and Central Ohio.',
        },
        about: {
          title: 'About Marcus Vance | Apex Diesel Mobile Mechanic Columbus',
          description:
            'Meet Marcus Vance, ASE Master Technician and founder of Apex Diesel in Columbus, OH.',
        },
        reviews: {
          title: 'Customer Reviews | Apex Diesel Mobile Auto & Diesel Repair',
          description:
            'Read verified customer reviews for Apex Diesel mobile auto and diesel repair in Central Ohio.',
        },
        faq: {
          title: 'Mobile Mechanic FAQ | Apex Diesel Columbus, OH',
          description:
            'Answers to common questions about mobile auto repair, diesel diagnostics, parts warranties, and roadside service areas.',
        },
        quote: {
          title: 'Request a Mobile Repair Quote | Apex Diesel Columbus',
          description:
            'Get a fast, transparent quote for on-site auto or diesel repair in Columbus and Central Ohio.',
        },
      },
    },
    trustBar: {
      bbbBadgeLabel: 'BBB Accredited Business',
      items: [
        'ASE Master Certified',
        'No Tow Needed - We Come To You',
        'Serving Columbus & Central OH',
      ],
    },
    valueProps: [
      {
        icon: 'truck',
        title: 'SKIP THE TOW BILL',
        description:
          'We bring commercial air, hydraulic jacks, OEM scan tools, and common parts straight to your driveway or jobsite.',
      },
      {
        icon: 'shield',
        title: '12-MONTH / 12K WARRANTY',
        description:
          'Every repair uses OEM or premium NAPA parts backed by our 12-month / 12,000-mile parts and labor guarantee.',
      },
      {
        icon: 'tag',
        title: 'UPFRONT LINE-ITEM QUOTES',
        description:
          'You approve the exact total before a single wrench turns. No surprise shop supplies or padded book hours.',
      },
    ],
    coreServices: [
      {
        id: 'diagnostics-electrical',
        title: 'DIAGNOSTICS & NO-START',
        summary:
          'Bi-directional OEM scanning, parasitic draw testing, alternators, batteries, and starter replacements.',
      },
      {
        id: 'diesel-fleet',
        title: 'HEAVY DIESEL & FLEET',
        summary:
          'Powerstroke, Duramax, Cummins, and Class 6-8 forced regens, fuel systems, and on-site PM schedules.',
      },
      {
        id: 'brakes-suspension',
        title: 'BRAKES & SUSPENSION',
        summary:
          'Pads, rotors, calipers, wheel bearings, ball joints, and air-brake chambers replaced in your driveway.',
      },
      {
        id: 'cooling-belts',
        title: 'COOLING & SERPENTINE',
        summary:
          'Water pumps, radiators, thermostats, hoses, tensioners, and belt kits to stop overheating fast.',
      },
      {
        id: 'pre-purchase',
        title: 'PRE-PURCHASE INSPECTIONS',
        summary:
          '120-point on-site mechanical and scan-tool inspections before you buy a used car, truck, or work rig.',
      },
      {
        id: 'roadside-emergency',
        title: 'ROADSIDE BREAKDOWN',
        summary:
          'Priority dispatch for stranded commuters, delivery vans, and commercial trucks across Central Ohio.',
      },
    ],
    services: [
      {
        id: 'diagnostics-electrical',
        title: 'DIAGNOSTICS & ELECTRICAL',
        description:
          'Pinpoint accuracy using dealer-level bi-directional scan tools and oscilloscopes so you never pay for guesswork.',
        bullets: [
          'Check-engine, ABS, and airbag fault diagnosis',
          'Alternator, starter, and dual-battery replacement',
          'Wiring harness, relay, and parasitic draw repair',
        ],
        image: serviceMobileWelding,
      },
      {
        id: 'diesel-fleet',
        title: 'DIESEL & FLEET MAINTENANCE',
        description:
          'Keep your work trucks earning instead of sitting at a dealership for two weeks. Scheduled lot PMs and urgent repairs.',
        bullets: [
          'DPF/DEF fault diagnostics and forced regenerations',
          'Fuel filter, injector, and lift-pump service',
          'DOT safety inspections and fleet oil/filter PMs',
        ],
        image: truckFrameAfterComplete,
      },
      {
        id: 'brakes-suspension',
        title: 'BRAKES & SUSPENSION',
        description:
          'Complete brake and front-end service done cleanly in your driveway or fleet yard.',
        bullets: [
          'Ceramic/heavy-duty pads, rotors, and calipers',
          'Wheel hubs, bearings, tie rods, and ball joints',
          'Air brake chambers, slack adjusters, and lines',
        ],
        image: trailerGussetAfterWelded,
      },
      {
        id: 'cooling-belts',
        title: 'COOLING SYSTEM & BELTS',
        description:
          'Stop leaks and overheating before they cost you a head gasket. Pressure testing and full component replacement on site.',
        bullets: [
          'Radiator, water pump, and thermostat replacement',
          'Coolant flushes and pressure leak detection',
          'Serpentine belts, idler pulleys, and tensioners',
        ],
        image: imgSkidSteer,
      },
      {
        id: 'pre-purchase',
        title: 'PRE-PURCHASE INSPECTIONS',
        description:
          'Know what you are buying before handing over cash. Detailed photo report, live scan data, and road-test notes.',
        bullets: [
          'Full module scan for hidden or cleared codes',
          'Undercarriage rust, leak, and frame check',
          'Same-day written repair estimate for negotiation',
        ],
        image: imgDamagedBumper,
      },
      {
        id: 'roadside-emergency',
        title: 'ROADSIDE EMERGENCY REPAIR',
        description:
          'Fast mobile response when a breakdown leaves your vehicle or loaded work truck sidelined.',
        bullets: [
          'No-start rescue, jump-starts, and fuel delivery',
          'Blown hoses, belts, and coolant line fixes',
          'Priority commercial fleet dispatch',
        ],
        image: precisionMiterWeld,
      },
    ],
    operatingPrinciples: {
      heading: 'THE CODE I WORK BY',
      intro:
        'Drivers deserve a mechanic who shows them the worn part, explains the fix in plain English, and stands behind every bolt.',
      items: [
        {
          number: '01',
          title: 'DIAGNOSE FIRST',
          description:
            'We test circuits, fuel pressure, and live data before quoting parts. No guessing on your dime.',
        },
        {
          number: '02',
          title: 'PLAIN-ENGLISH PRICING',
          description:
            'Clear line-item estimates upfront. You see parts and labor separately before we start.',
        },
        {
          number: '03',
          title: 'CLEAN WORKSPACE',
          description:
            'Fluid catch pans, fender covers, and zero oil stains left in your driveway or lot.',
        },
        {
          number: '04',
          title: 'BACKED BY WARRANTY',
          description:
            'Every repair is covered by our 12-month / 12,000-mile guarantee—if it acts up, I come right back.',
        },
      ],
    },
    whyChooseUs: [
      { title: 'NO TOW REQUIRED', description: 'Save $150+ and hours of waiting on a flatbed.' },
      { title: 'OEM-GRADE PARTS', description: 'Reliable components with a 12-month warranty.' },
      { title: 'FLEET READY', description: 'Gas, diesel, and commercial vans serviced on your lot.' },
    ],
    capabilities: [
      { label: 'CERTIFICATION', value: 'ASE Master' },
      { label: 'DIAGNOSTICS', value: 'OEM Bi-Dir' },
      { label: 'ENGINES', value: 'Gas & Diesel' },
      { label: 'WARRANTY', value: '12mo / 12k mi' },
    ],
    faq: {
      updatedYear: '2026',
      groups: [
        {
          title: 'CAPABILITIES',
          items: [
            {
              question: 'What vehicles does Apex Diesel service?',
              answer:
                'We service domestic, Asian, and European cars and SUVs, plus 3/4-ton and 1-ton diesel pickups (Powerstroke, Duramax, Cummins) and medium-duty commercial box trucks.',
            },
            {
              question: 'Can you really do major repairs in my driveway?',
              answer:
                'Yes. About 85% of common auto and diesel repairs—brakes, alternators, starters, water pumps, injectors, suspension, and diagnostics—can be performed cleanly on site.',
            },
            {
              question: 'Do you supply the parts or can I provide my own?',
              answer:
                'We source OEM and commercial-grade parts with our 12-month warranty. We can install customer-supplied parts on request, though parts warranty then stays with the supplier.',
            },
          ],
        },
        {
          title: 'PRICING',
          items: [
            {
              question: 'Is there a diagnostic or call-out fee?',
              answer:
                'Yes, our mobile diagnostic visit covers travel and up to one hour of testing. If you approve the repair on the spot, half the diagnostic fee is credited toward the job.',
            },
            {
              question: 'Do you offer commercial fleet accounts?',
              answer:
                'Yes. Local contractors and delivery fleets with 3+ vehicles receive priority scheduling and net-15 invoicing.',
            },
          ],
        },
      ],
      serviceAreaCards: [
        {
          eyebrow: 'COVERAGE',
          question: 'WHERE DO YOU DISPATCH?',
          answer:
            'Apex Diesel is based in Columbus, OH and serves a 50-mile radius including Dublin, Westerville, Grove City, Hilliard, and Delaware.',
        },
        {
          eyebrow: 'ROADSIDE',
          question: 'DO YOU OFFER AFTER-HOURS BREAKDOWN HELP?',
          answer:
            'Yes. Commercial trucks and stranded motorists can request priority roadside dispatch along I-70, I-71, and I-270.',
        },
      ],
      schedulingCards: [
        {
          title: 'SAME-DAY SLOTS',
          description: 'Morning calls for no-starts and brakes often get same-day service.',
        },
        {
          title: 'FLEET PM PLANS',
          description: 'Weekend and after-hours lot servicing so your crew never loses billable time.',
        },
        {
          title: 'FAST ESTIMATES',
          description: 'Send your VIN and symptom online for a quote within 2 hours.',
        },
      ],
      ctaDescription:
        'Need a reliable mobile mechanic in Columbus? Send your VIN and symptoms to Apex Diesel for a fast, honest estimate.',
    },
    quoteForm: {
      jobTypes: [
        { value: 'diagnostics', label: 'No-start / Diagnostics' },
        { value: 'brakes', label: 'Brakes / Suspension' },
        { value: 'diesel', label: 'Diesel / DPF / Fuel' },
        { value: 'electrical', label: 'Battery / Alternator / Starter' },
        { value: 'cooling', label: 'Overheating / Coolant Leak' },
        { value: 'fleet-pm', label: 'Fleet Maintenance / DOT' },
        { value: 'inspection', label: 'Pre-Purchase Inspection' },
        { value: 'other', label: 'Other Repair' },
      ],
      materials: [
        { value: 'gas-auto', label: 'Gas Car / SUV / Truck' },
        { value: 'light-diesel', label: 'Light Diesel (3/4–1 Ton)' },
        { value: 'heavy-diesel', label: 'Medium / Heavy Commercial' },
        { value: 'unsure', label: 'Not sure' },
      ],
      urgencyOptions: [
        { value: 'emergency', label: 'Stranded / Roadside Now' },
        { value: 'this-week', label: 'This week' },
        { value: 'this-month', label: 'This month' },
        { value: 'flexible', label: 'Flexible / Routine PM' },
      ],
      serviceToJobType: {
        'diagnostics-electrical': 'diagnostics',
        'diesel-fleet': 'diesel',
        'brakes-suspension': 'brakes',
        'cooling-belts': 'cooling',
        'pre-purchase': 'inspection',
        'roadside-emergency': 'diagnostics',
      },
      responseTimeText: '2 hours',
      emailSubjectPrefix: 'Apex Diesel Service Request',
    },
  },

  treeService: {
    company: {
      name: 'Timberline Tree',
      nameFirst: 'Timberline',
      nameAccent: 'Tree',
      tagline:
        'Safe technical tree removals, precision canopy pruning, stump grinding, and 24/7 emergency storm cleanup.',
      url: 'https://timberlinetreepro.com',
      ogImage: '/og-image.jpg',
      priceRange: '$$',
      licensedBadge: 'ISA Certified & Insured',
      heroBadge: 'ISA ARBORIST • GRAND RAPIDS & WEST MI',
      heroHeadlineLine1: 'TREE REMOVAL & STORM CLEANUP',
      heroHeadlineLine2: 'WEST MICHIGAN',
      heroSubheadline:
        'Tight-access rigging, crane removals, stump grinding, and 24/7 emergency storm response—executed safely with zero lawn damage.',
      serviceTypeLabel: '24/7 STORM CREW',
      proofEyebrow: 'THE TIMBERLINE DIFFERENCE',
      proofHeading: 'CONTROLLED RIGGING. ZERO YARD WRECKAGE.',
      proofBody:
        'Founded by Caleb Mercer, Timberline Tree combines ISA-certified arborist knowledge with heavy rigging gear and turf-protection mats. We leave your property safer and cleaner than we found it.',
      servicesHeroIntro:
        "West Michigan's technical tree care crew. From hazardous overhanging oaks to midnight storm blowdowns, we handle tough removals safely.",
      commercialAudienceCopy:
        'HOA canopy maintenance, municipal lot clearing, commercial storm response, and sightline pruning for property managers.',
      residentialAudienceCopy:
        'Dead ash leaning over the garage, overgrown maple shading the roof, or ugly stumps in the backyard? We handle it start to finish.',
      workIntroCopy:
        'Real crane removals, storm rescues, and precision pruning jobs across Grand Rapids and West Michigan.',
    },
    owner: {
      firstName: 'Caleb',
      fullName: 'Caleb Mercer',
      jobTitle: 'Owner & ISA Certified Arborist',
    },
    contact: {
      phone: '616-555-0148',
      phoneE164: '+16165550148',
      email: 'estimates@timberlinetreepro.com',
      hours: 'Mon-Sat 7:00a-6:00p, 24/7 Emergency Storm Line',
      shortHours: 'Mon-Sat: 7am - 6pm',
      openingHours: {
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '07:00',
        closes: '18:00',
      },
    },
    location: {
      city: 'Grand Rapids',
      state: 'Michigan',
      stateCode: 'MI',
      country: 'US',
      primaryRegion: 'Grand Rapids and West Michigan',
      shortRegion: 'Grand Rapids & West MI',
      regionShortName: 'West MI',
      regionFullName: 'West Michigan',
      serviceRadius: '45-mile radius',
      faqServiceRadius: '45+ miles',
      extendedRegions: 'Lakeshore and Muskegon counties',
      mobileCoverageIntro:
        'Based in Grand Rapids with bucket trucks, spider lifts, and heavy chippers, we cover a 45-mile radius across West Michigan.',
      cities: [
        'Grand Rapids',
        'Ada',
        'Rockford',
        'Kentwood',
        'Wyoming',
        'Grandville',
        'Byron Center',
        'Zeeland',
      ],
      geo: {
        latitude: 42.9634,
        longitude: -85.6681,
      },
    },
    credentials: {
      bbbLabel: 'BBB Accredited',
      bbbAccreditedSince: '2023-08-15',
      bbbAccreditedDisplay: 'August 15, 2023',
      bbbAccreditedMonthYear: 'August 2023',
      bbbRating: 'A+ Industry Rating',
      bbbProfileUrl: 'https://www.bbb.org',
      awsTitle: 'ISA CERTIFIED ARBORIST',
      awsDetail: 'International Society of Arboriculture Credentialed Crew',
      awsRoleBadge: 'ISA CERTIFIED ARBORIST',
      insuranceTitle: '$2M LIABILITY + WORK COMP',
      insuranceDetail: 'Full property & crew coverage—certificates on request',
      licensedStatus: 'Fully Insured & Workers Comp',
    },
    social: {
      facebook: 'https://www.facebook.com',
      facebookReviews: 'https://www.facebook.com',
      googleReviews: 'https://www.google.com',
      bbbReviews: 'https://www.bbb.org',
    },
    seo: {
      defaultKeywords:
        'tree removal Grand Rapids, 24/7 storm cleanup West Michigan, emergency tree service, stump grinding, ISA arborist, tree trimming',
      pages: {
        home: {
          title: 'Tree Removal & 24/7 Storm Cleanup in Grand Rapids | Timberline Tree',
          description:
            'Insured ISA-certified tree removal, canopy pruning, stump grinding, and 24/7 emergency storm cleanup in Grand Rapids & West Michigan.',
        },
        services: {
          title: 'Tree Removal, Pruning & Stump Grinding Services | Timberline Tree',
          description:
            'Hazardous tree removals, crane work, storm cleanup, stump grinding, and lot clearing across West Michigan.',
        },
        work: {
          title: 'Recent Tree Removals & Storm Jobs | Timberline Tree',
          description:
            'Inspect our technical rigging, hazardous removals, and storm cleanup work in West Michigan.',
        },
        about: {
          title: 'About Caleb Mercer | Timberline Tree Grand Rapids',
          description:
            'Meet Caleb Mercer, ISA Certified Arborist and owner of Timberline Tree serving Grand Rapids, MI.',
        },
        reviews: {
          title: 'Verified Tree Service Reviews | Timberline Tree',
          description:
            'Read verified homeowner and property manager reviews for Timberline Tree in West Michigan.',
        },
        faq: {
          title: 'Tree Removal & Storm Cleanup FAQ | Timberline Tree',
          description:
            'Common questions about tree removal insurance, storm claims, stump grinding depth, and debris haul-away.',
        },
        quote: {
          title: 'Free Tree Removal Estimate | Timberline Tree Grand Rapids',
          description:
            'Request a free written estimate for tree removal, pruning, or emergency storm cleanup in West Michigan.',
        },
      },
    },
    trustBar: {
      bbbBadgeLabel: 'BBB Accredited Business',
      items: [
        'ISA Certified & Insured',
        '24/7 Emergency Storm Response',
        'Serving Grand Rapids & West MI',
      ],
    },
    valueProps: [
      {
        icon: 'truck',
        title: '24/7 STORM RESPONSE',
        description:
          'Tree on your roof or blocking the driveway at 2 AM? Our emergency crew mobilizes fast and documents for insurance.',
      },
      {
        icon: 'shield',
        title: 'TURF-SAFE RIGGING',
        description:
          'We lay AlturnaMATS under heavy equipment and lower limbs on ropes—protecting roofs, fences, and lawns.',
      },
      {
        icon: 'tag',
        title: 'COMPLETE CLEANUP',
        description:
          'Every written quote includes chipping, log haul-away, and final yard raking so no mess is left behind.',
      },
    ],
    coreServices: [
      {
        id: 'tree-removal',
        title: 'HAZARDOUS TREE REMOVAL',
        summary:
          'Sectional climbing, bucket truck, and crane removals for dead, storm-damaged, or tight-quarters trees.',
      },
      {
        id: 'storm-cleanup',
        title: '24/7 STORM CLEANUP',
        summary:
          'Immediate limb clearing, roof tarping coordination, and insurance-ready photo documentation.',
      },
      {
        id: 'pruning-trimming',
        title: 'CANOPY PRUNING',
        summary:
          'Crown thinning, deadwood removal, and roof/driveway clearance to keep mature trees healthy.',
      },
      {
        id: 'stump-grinding',
        title: 'STUMP GRINDING',
        summary:
          'Deep grinding 8–12 inches below grade with optional topsoil backfill and grass seed.',
      },
      {
        id: 'lot-clearing',
        title: 'LOT & BRUSH CLEARING',
        summary:
          'Selective clearing for new builds, pole barns, fence lines, and overgrown wooded backyards.',
      },
      {
        id: 'cabling-bracing',
        title: 'CABLING & RISK CHECKS',
        summary:
          'Structural cabling for split-crotch oaks and maples plus honest arborist hazard assessments.',
      },
    ],
    services: [
      {
        id: 'tree-removal',
        title: 'HAZARDOUS TREE REMOVAL',
        description:
          'Technical dismantling of large or compromised trees over houses, sheds, pools, and utility drops.',
        bullets: [
          'Controlled rope rigging and crane-assisted picks',
          'Turf protection mats to prevent lawn ruts',
          'Full brush chipping and log haul-away included',
        ],
        image: serviceMobileWelding,
      },
      {
        id: 'storm-cleanup',
        title: '24/7 EMERGENCY STORM CLEANUP',
        description:
          'Rapid response after high winds, ice storms, and summer squalls to make your property safe again.',
        bullets: [
          'Trees lifted cleanly off roofs, garages, and vehicles',
          'Direct photo documentation for homeowner insurance',
          'Same-day driveway and access-road clearing',
        ],
        image: imgSkidSteer,
      },
      {
        id: 'pruning-trimming',
        title: 'PRECISION PRUNING & TRIMMING',
        description:
          'Proper ANSI A300 pruning cuts that improve tree health, wind resistance, and curb appeal—never destructive topping.',
        bullets: [
          'Deadwood and hanger removal over walkways',
          'Roof, siding, and solar-panel clearance',
          'Crown raising for mowers and delivery trucks',
        ],
        image: imgHandrail,
      },
      {
        id: 'stump-grinding',
        title: 'STUMP GRINDING & ROOT CHASING',
        description:
          'Reclaim your lawn with compact backyard-gate grinders that eliminate tripping hazards and surface roots.',
        bullets: [
          'Fits through standard 36-inch backyard gates',
          'Grinds 8–12 inches below grade for replanting',
          'Chip haul-away and topsoil leveling available',
        ],
        image: trailerGussetAfterWelded,
      },
      {
        id: 'lot-clearing',
        title: 'LOT & FENCE-LINE CLEARING',
        description:
          'Fast clearing of invasive buckthorn, scrub trees, and overgrown edges for new construction or fencing.',
        bullets: [
          'Building pad and driveway corridor clearing',
          'Forestry mulching and brush chipping',
          'Selective preservation of healthy shade trees',
        ],
        image: truckFrameAfterComplete,
      },
      {
        id: 'cabling-bracing',
        title: 'CABLING & ARBORIST INSPECTIONS',
        description:
          'Preserve valuable heritage trees with dynamic cabling systems and honest structural risk evaluations.',
        bullets: [
          'Dynamic and steel-cable limb support installation',
          'Emerald ash borer & oak wilt risk checks',
          'Written reports for buyers and HOAs',
        ],
        image: precisionMiterWeld,
      },
    ],
    operatingPrinciples: {
      heading: 'THE CODE I WORK BY',
      intro:
        'Tree work leaves zero margin for shortcuts. Every climb and every rigging cut follows four strict standards.',
      items: [
        {
          number: '01',
          title: 'SAFETY FIRST, ALWAYS',
          description:
            'ANSI Z133 safety protocols, full PPE, and controlled rigging—protecting your home and our crew.',
        },
        {
          number: '02',
          title: 'HONEST ARBORIST ADVICE',
          description:
            "If a tree can be saved with a smart prune instead of a removal, I'll tell you straight.",
        },
        {
          number: '03',
          title: 'SPOTLESS CLEANUP',
          description:
            'We rake, blow off roofs and driveways, and haul every stick before asking for final payment.',
        },
        {
          number: '04',
          title: 'PROPERLY INSURED',
          description:
            'Both $2M general liability and full tree-care workers comp—verified before we unload a saw.',
        },
      ],
    },
    whyChooseUs: [
      { title: 'ZERO LAWN DAMAGE', description: 'Protective ground mats and careful rigging.' },
      { title: 'INSURANCE FRIENDLY', description: 'Clear itemized invoices for storm claims.' },
      { title: 'FULL HAUL-AWAY', description: 'Wood, brush, and raked twigs leave with us.' },
    ],
    capabilities: [
      { label: 'CREDENTIAL', value: 'ISA Arborist' },
      { label: 'EMERGENCY', value: '24/7 Dispatch' },
      { label: 'EQUIPMENT', value: 'Spider Lift' },
      { label: 'COVERAGE', value: '$2M + WC' },
    ],
    faq: {
      updatedYear: '2026',
      groups: [
        {
          title: 'CAPABILITIES',
          items: [
            {
              question: 'Are you insured with both liability and workers compensation?',
              answer:
                'Yes. Timberline Tree carries $2M in general liability plus full arborist workers compensation insurance. We gladly email our COI directly to you before work begins.',
            },
            {
              question: 'Can you remove trees in tight fenced backyards?',
              answer:
                'Yes. Our tracked spider lift fits through a 36-inch gate and reaches 75 feet, letting us dismantle tight backyard trees safely without driving heavy trucks over your lawn.',
            },
            {
              question: 'Do you work with homeowner insurance on storm damage?',
              answer:
                'Yes. We provide before/after photos, storm-date documentation, and itemized emergency billing formatted for quick insurance reimbursement.',
            },
          ],
        },
        {
          title: 'PRICING',
          items: [
            {
              question: 'Are estimates free?',
              answer:
                'Yes. Send photos online for a ballpark range or schedule a free on-site walk-through with Caleb anywhere in our West Michigan service area.',
            },
            {
              question: 'Is stump grinding included with tree removal?',
              answer:
                'We quote tree removal and stump grinding as separate line items on the same proposal so you can bundle them for a discount or choose removal only.',
            },
          ],
        },
      ],
      serviceAreaCards: [
        {
          eyebrow: 'COVERAGE',
          question: 'WHAT IS YOUR PRIMARY SERVICE RADIUS?',
          answer:
            'Timberline Tree serves a 45-mile radius around Grand Rapids, including Ada, Rockford, Kentwood, Wyoming, Grandville, and Zeeland.',
        },
        {
          eyebrow: 'STORM RESPONSE',
          question: 'HOW FAST CAN YOU RESPOND TO A FALLEN TREE?',
          answer:
            'Emergency calls involving structures or blocked driveways receive priority dispatch—often on site within 2 to 4 hours.',
        },
      ],
      schedulingCards: [
        {
          title: 'STANDARD BOOKING',
          description: 'Most routine removals and pruning jobs schedule within 5–10 days.',
        },
        {
          title: 'STORM PRIORITY',
          description: '24/7 emergency line for trees on roofs, garages, or driveways.',
        },
        {
          title: 'ON-SITE QUOTES',
          description: 'Written fixed-price proposals delivered within 24 hours of walkthrough.',
        },
      ],
      ctaDescription:
        'Have a hazardous tree or storm damage in West Michigan? Request a free written estimate from Timberline Tree today.',
    },
    quoteForm: {
      jobTypes: [
        { value: 'removal', label: 'Tree removal' },
        { value: 'storm', label: '24/7 Storm cleanup' },
        { value: 'pruning', label: 'Trimming / Pruning' },
        { value: 'stump', label: 'Stump grinding' },
        { value: 'clearing', label: 'Lot / Brush clearing' },
        { value: 'cabling', label: 'Cabling / Inspection' },
        { value: 'other', label: 'Other tree work' },
      ],
      materials: [
        { value: 'small-tree', label: 'Small (< 25 ft)' },
        { value: 'medium-tree', label: 'Medium (25–50 ft)' },
        { value: 'large-tree', label: 'Large (50+ ft / Over House)' },
        { value: 'unsure', label: 'Multiple / Not sure' },
      ],
      urgencyOptions: [
        { value: 'emergency', label: 'Emergency / On Structure' },
        { value: 'this-week', label: 'This week' },
        { value: 'this-month', label: 'This month' },
        { value: 'flexible', label: 'Flexible / Planning ahead' },
      ],
      serviceToJobType: {
        'tree-removal': 'removal',
        'storm-cleanup': 'storm',
        'pruning-trimming': 'pruning',
        'stump-grinding': 'stump',
        'lot-clearing': 'clearing',
        'cabling-bracing': 'cabling',
      },
      responseTimeText: '24 hours',
      emailSubjectPrefix: 'Timberline Tree Estimate Request',
    },
  },

  concreteFencing: {
    company: {
      name: 'Ironclad Flatwork',
      nameFirst: 'Ironclad',
      nameAccent: 'Flatwork',
      tagline:
        'Reinforced concrete driveways, stamped patios, pole-barn slabs, and built-to-last cedar, vinyl, and aluminum privacy fencing.',
      url: 'https://ironcladflatwork.com',
      ogImage: '/og-image.jpg',
      priceRange: '$$',
      licensedBadge: 'Licensed, Bonded & Insured',
      heroBadge: 'ACI FINISHER • FORT WAYNE & NE INDIANA',
      heroHeadlineLine1: 'CONCRETE & FENCING IN',
      heroHeadlineLine2: 'NORTHEAST INDIANA',
      heroSubheadline:
        'Properly compacted stone bases, 4,000 PSI fiber-reinforced pours, and deep-set fence posts built to survive Midwest freeze-thaw cycles.',
      serviceTypeLabel: 'TURNKEY CREW',
      proofEyebrow: 'THE IRONCLAD DIFFERENCE',
      proofHeading: 'BUILT FROM THE SUBBASE UP',
      proofBody:
        'Founded by Derek Kowalski, Ironclad Flatwork never cuts corners where you cannot see them. From compacted #53 gravel and rebar grids to 42-inch frost-depth fence footings, our work stays flat and plumb for decades.',
      servicesHeroIntro:
        "Northeast Indiana's concrete and fencing specialists. One reliable crew for driveways, patios, shop slabs, and full perimeter privacy fences.",
      commercialAudienceCopy:
        'ADA sidewalks, dumpster pads, warehouse aprons, and chain-link or ornamental security fencing for local businesses.',
      residentialAudienceCopy:
        'Cracked driveway replacement, backyard stamped patio, or a dog-proof cedar privacy fence? We handle demo, permits, and cleanup.',
      workIntroCopy:
        'Real driveways, patios, pole-barn floors, and privacy fence installations across Fort Wayne and Northeast Indiana.',
    },
    owner: {
      firstName: 'Derek',
      fullName: 'Derek Kowalski',
      jobTitle: 'Owner & Lead Concrete Finisher',
    },
    contact: {
      phone: '260-555-0172',
      phoneE164: '+12605550172',
      email: 'quotes@ironcladflatwork.com',
      hours: 'Mon-Fri 7:00a-5:30p, Sat by appointment',
      shortHours: 'Mon-Fri: 7am - 5:30pm',
      openingHours: {
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '07:00',
        closes: '17:30',
      },
    },
    location: {
      city: 'Fort Wayne',
      state: 'Indiana',
      stateCode: 'IN',
      country: 'US',
      primaryRegion: 'Fort Wayne and Northeast Indiana',
      shortRegion: 'Fort Wayne & NE IN',
      regionShortName: 'NE Indiana',
      regionFullName: 'Northeast Indiana',
      serviceRadius: '45-mile radius',
      faqServiceRadius: '45+ miles',
      extendedRegions: 'Allen, Whitley, DeKalb, and Huntington counties',
      mobileCoverageIntro:
        'Based in Fort Wayne, our concrete and fencing crews serve a 45-mile radius across Northeast Indiana.',
      cities: [
        'Fort Wayne',
        'New Haven',
        'Leo-Cedarville',
        'Huntertown',
        'Auburn',
        'Columbia City',
        'Roanoke',
        'Bluffton',
      ],
      geo: {
        latitude: 41.0793,
        longitude: -85.1394,
      },
    },
    credentials: {
      bbbLabel: 'BBB Accredited',
      bbbAccreditedSince: '2024-04-10',
      bbbAccreditedDisplay: 'April 10, 2024',
      bbbAccreditedMonthYear: 'April 2024',
      bbbRating: 'A+ Industry Rating',
      bbbProfileUrl: 'https://www.bbb.org',
      awsTitle: 'ACI CERTIFIED FINISHER',
      awsDetail: 'American Concrete Institute Flatwork Standards',
      awsRoleBadge: 'ACI FLATWORK SPECIALIST',
      insuranceTitle: '$2M GENERAL LIABILITY',
      insuranceDetail: 'Licensed, bonded, and insured for residential & commercial',
      licensedStatus: 'Licensed, Bonded & Insured',
    },
    social: {
      facebook: 'https://www.facebook.com',
      facebookReviews: 'https://www.facebook.com',
      googleReviews: 'https://www.google.com',
      bbbReviews: 'https://www.bbb.org',
    },
    seo: {
      defaultKeywords:
        'concrete driveway Fort Wayne, stamped concrete patio, privacy fence installation NE Indiana, pole barn slab, concrete contractor near me',
      pages: {
        home: {
          title: 'Concrete Driveways & Privacy Fencing in Fort Wayne | Ironclad Flatwork',
          description:
            'Reinforced concrete driveways, patios, shop slabs, and cedar/vinyl privacy fencing in Fort Wayne & NE Indiana. Free quotes: 260-555-0172.',
        },
        services: {
          title: 'Concrete Flatwork & Fencing Services | Ironclad Flatwork',
          description:
            'Driveway replacement, stamped concrete patios, pole-barn slabs, sidewalks, and wood, vinyl, or aluminum fencing.',
        },
        work: {
          title: 'Concrete & Fencing Portfolio | Ironclad Flatwork Fort Wayne',
          description:
            'Browse completed driveways, stamped patios, garage floors, and privacy fences in Northeast Indiana.',
        },
        about: {
          title: 'About Derek Kowalski | Ironclad Flatwork Fort Wayne',
          description:
            'Meet Derek Kowalski, owner of Ironclad Flatwork—ACI-certified concrete and fencing contractor in Fort Wayne, IN.',
        },
        reviews: {
          title: 'Customer Reviews | Ironclad Flatwork Concrete & Fencing',
          description:
            'See what Fort Wayne homeowners and builders say about our concrete pours and fence installations.',
        },
        faq: {
          title: 'Concrete & Fencing FAQ | Ironclad Flatwork',
          description:
            'Answers on concrete thickness, rebar, curing times, fence post depth, utility locates, and HOA approvals.',
        },
        quote: {
          title: 'Request a Concrete or Fence Quote | Ironclad Flatwork',
          description:
            'Get a free written quote for your driveway, patio, slab, or privacy fence in Fort Wayne, IN.',
        },
      },
    },
    trustBar: {
      bbbBadgeLabel: 'BBB Accredited Business',
      items: [
        '4,000 PSI Air-Entrained Mix',
        'Demo & Haul-Away Included',
        'Serving Fort Wayne & NE IN',
      ],
    },
    valueProps: [
      {
        icon: 'truck',
        title: 'FULL TEAR-OUT & PREP',
        description:
          'We remove cracked slabs, grade for positive drainage, and plate-compact fresh stone before pouring.',
      },
      {
        icon: 'shield',
        title: 'FREEZE-THAW ENGINEERED',
        description:
          '4,000 PSI air-entrained concrete, #4 rebar reinforcement, and saw-cut control joints built for Midwest winters.',
      },
      {
        icon: 'tag',
        title: 'ONE CREW, ZERO RUNAROUND',
        description:
          'Bundle your patio and privacy fence on one schedule with clear square-foot and linear-foot pricing.',
      },
    ],
    coreServices: [
      {
        id: 'driveways',
        title: 'CONCRETE DRIVEWAYS',
        summary:
          'Full tear-out and 4–6 inch reinforced pours with broom finish, picture-frame edges, and sealer.',
      },
      {
        id: 'patios-stamped',
        title: 'PATIOS & STAMPED CONCRETE',
        summary:
          'Custom ashlar slate, cobblestone, and exposed-aggregate backyard patios and firepit pads.',
      },
      {
        id: 'slabs-garages',
        title: 'POLE BARN & SHOP SLABS',
        summary:
          'Laser-leveled monolithic slabs and power-troweled garage floors engineered for heavy lifts.',
      },
      {
        id: 'privacy-fencing',
        title: 'CEDAR & VINYL PRIVACY',
        summary:
          'Deep-set concrete-footed posts, heavy rails, and sag-free steel-framed gates built to stay straight.',
      },
      {
        id: 'aluminum-chainlink',
        title: 'ALUMINUM & CHAIN LINK',
        summary:
          'Pool-code ornamental aluminum fencing and black vinyl-coated chain link for yards and pets.',
      },
      {
        id: 'sidewalks-aprons',
        title: 'SIDEWALKS & APRONS',
        summary:
          'City-spec curb approaches, front walkways, steps, and commercial ADA ramps.',
      },
    ],
    services: [
      {
        id: 'driveways',
        title: 'CONCRETE DRIVEWAYS & APRONS',
        description:
          'Built to handle heavy pickups, boats, and Midwest freeze-thaw cycles without heaving or premature spalling.',
        bullets: [
          'Complete old concrete/asphalt demo and haul-away',
          '4"–6" 4,000 PSI air-entrained mix with #4 rebar',
          'Penetrating silane/siloxane salt-guard sealer',
        ],
        image: serviceMobileWelding,
      },
      {
        id: 'patios-stamped',
        title: 'PATIOS & STAMPED CONCRETE',
        description:
          'Transform your backyard with decorative stamped textures, integral color, and crisp saw-cut borders.',
        bullets: [
          'Ashlar slate, wood-plank, and stone stamp patterns',
          'Integral color + antique release + high-solids sealer',
          'Integrated steps, seat walls, and hot-tub pads',
        ],
        image: precisionMiterWeld,
      },
      {
        id: 'slabs-garages',
        title: 'POLE BARN & GARAGE SLABS',
        description:
          'Flat, laser-screeded, power-troweled floors built for workshops, car lifts, and equipment storage.',
        bullets: [
          '6-mil vapor barrier and rigid perimeter insulation',
          'Thickened edges for 2-post automotive lifts',
          'Control joints sawed same day to prevent random cracking',
        ],
        image: truckFrameAfterComplete,
      },
      {
        id: 'privacy-fencing',
        title: 'WOOD & VINYL PRIVACY FENCING',
        description:
          'Stick-built Western Red Cedar and heavy-wall virgin vinyl fences—never flimsy pre-built big-box panels.',
        bullets: [
          'Posts set 36–42 inches deep in wet-poured concrete',
          'Ring-shank stainless fasteners that never streak',
          'Welded steel gate frames to eliminate gate sag',
        ],
        image: imgHandrail,
      },
      {
        id: 'aluminum-chainlink',
        title: 'ORNAMENTAL ALUMINUM & CHAIN LINK',
        description:
          'Low-maintenance perimeter fencing that meets local pool codes and secures pets or commercial yards.',
        bullets: [
          'Powder-coated aluminum with self-closing pool latches',
          'Commercial-grade galvanized or black vinyl chain link',
          'Custom double-drive gates for mowers and trailers',
        ],
        image: stainlessFlangeWeldment,
      },
      {
        id: 'sidewalks-aprons',
        title: 'SIDEWALKS, STEPS & COMMERCIAL',
        description:
          'Municipal-compliant walkways, front entry steps, dumpster pads, and loading aprons.',
        bullets: [
          'City right-of-way permits and inspections handled',
          'ADA tactile domes and compliant slope grading',
          'Heavy-duty 8-inch commercial dumpster pads',
        ],
        image: imgSkidSteer,
      },
    ],
    operatingPrinciples: {
      heading: 'THE CODE I WORK BY',
      intro:
        'Good concrete and straight fences are all about prep. We never rush the grade or skimp on depth.',
      items: [
        {
          number: '01',
          title: 'PROPER SUBBASE',
          description:
            'Soft dirt gets dug out and replaced with compacted #53 crushed limestone—every single pour.',
        },
        {
          number: '02',
          title: 'FROST-DEPTH FOOTINGS',
          description:
            'Every fence post goes below the frost line in real concrete so gates still latch in February.',
        },
        {
          number: '03',
          title: 'CLEAN EDGES & GRADE',
          description:
            'We backfill edges, haul away form lumber, and leave your yard tidy when we pull out.',
        },
        {
          number: '04',
          title: 'STRAIGHT TIMELINES',
          description:
            'Weather affects concrete—we communicate daily so you always know pour day and cure windows.',
        },
      ],
    },
    whyChooseUs: [
      { title: 'STICK-BUILT FENCES', description: 'Built board by board to follow your grade.' },
      { title: 'REBAR STANDARD', description: 'Reinforced concrete that stands up to winter.' },
      { title: '811 & PERMITS', description: 'We coordinate utility locates and HOA packets.' },
    ],
    capabilities: [
      { label: 'CONCRETE MIX', value: '4,000 PSI' },
      { label: 'REINFORCEMENT', value: '#4 Rebar' },
      { label: 'POST DEPTH', value: '36"–42" Set' },
      { label: 'SEALER', value: 'Salt-Guard' },
    ],
    faq: {
      updatedYear: '2026',
      groups: [
        {
          title: 'CAPABILITIES',
          items: [
            {
              question: 'How soon can I drive on my new concrete driveway?',
              answer:
                'You can walk on it after 24 hours, park passenger cars after 7 days, and put heavy work trucks or dumpsters on it after 14–28 days of curing.',
            },
            {
              question: 'Do you handle 811 utility locates and HOA paperwork?',
              answer:
                'Yes. We call in 811 locates prior to every dig and provide clean site sketches and material spec sheets for HOA approval.',
            },
            {
              question: 'Do you use pre-made fence panels or stick-build on site?',
              answer:
                'For wood privacy fences we stick-build on site with #1 cedar pickets and 2x4 rails so the fence follows your yard contours cleanly with no big gaps underneath.',
            },
          ],
        },
        {
          title: 'PRICING',
          items: [
            {
              question: 'How do you quote concrete and fencing?',
              answer:
                'We measure on site and provide an exact fixed-price proposal covering demo, stone base, concrete/materials, labor, and cleanup.',
            },
            {
              question: 'Do you require a deposit?',
              answer:
                'We take a 30% material deposit to lock your spot on the schedule, with the balance due only after final walkthrough.',
            },
          ],
        },
      ],
      serviceAreaCards: [
        {
          eyebrow: 'COVERAGE',
          question: 'WHAT AREAS DO YOU SERVE?',
          answer:
            'Ironclad Flatwork serves Fort Wayne, New Haven, Leo-Cedarville, Huntertown, Auburn, Columbia City, and surrounding NE Indiana.',
        },
        {
          eyebrow: 'SEASONALITY',
          question: 'DO YOU INSTALL FENCES YEAR-ROUND?',
          answer:
            'Yes—fencing runs nearly year-round as long as the ground is workable, while outdoor concrete pours run April through November.',
        },
      ],
      schedulingCards: [
        {
          title: 'ESTIMATES',
          description: 'On-site laser measurement and written quote within 48 hours.',
        },
        {
          title: 'PROJECT DURATION',
          description: 'Most driveways and backyard fences complete in 2–4 days.',
        },
        {
          title: 'HOA PACKETS',
          description: 'Spec sheets and layout drawings included at no extra charge.',
        },
      ],
      ctaDescription:
        'Ready to upgrade your driveway, patio, or privacy fence in Fort Wayne? Request a free written estimate from Ironclad Flatwork.',
    },
    quoteForm: {
      jobTypes: [
        { value: 'driveway', label: 'Concrete driveway' },
        { value: 'patio', label: 'Patio / Stamped concrete' },
        { value: 'slab', label: 'Pole barn / Garage slab' },
        { value: 'wood-fence', label: 'Cedar privacy fence' },
        { value: 'vinyl-fence', label: 'Vinyl privacy fence' },
        { value: 'aluminum-fence', label: 'Aluminum / Chain-link fence' },
        { value: 'sidewalk', label: 'Sidewalk / Steps / Apron' },
        { value: 'other', label: 'Other concrete or fence' },
      ],
      materials: [
        { value: 'broom-concrete', label: 'Broom-Finish Concrete' },
        { value: 'stamped-concrete', label: 'Stamped / Colored Concrete' },
        { value: 'cedar', label: 'Western Red Cedar' },
        { value: 'vinyl-aluminum', label: 'Vinyl or Aluminum' },
      ],
      urgencyOptions: [
        { value: 'emergency', label: 'ASAP / Storm Damaged Fence' },
        { value: 'this-week', label: 'Next 2 weeks' },
        { value: 'this-month', label: 'This month' },
        { value: 'flexible', label: 'Planning for next season' },
      ],
      serviceToJobType: {
        driveways: 'driveway',
        'patios-stamped': 'patio',
        'slabs-garages': 'slab',
        'privacy-fencing': 'wood-fence',
        'aluminum-chainlink': 'aluminum-fence',
        'sidewalks-aprons': 'sidewalk',
      },
      responseTimeText: '24 hours',
      emailSubjectPrefix: 'Ironclad Flatwork Quote Request',
    },
  },

  landscaping: {
    company: {
      name: 'Stonebrook Outdoor',
      nameFirst: 'Stonebrook',
      nameAccent: 'Outdoor',
      tagline:
        'Custom paver patios, retaining walls, French drain grading, and clean landscape transformations built to handle Midwest rain.',
      url: 'https://stonebrookoutdoor.com',
      ogImage: '/og-image.jpg',
      priceRange: '$$',
      licensedBadge: 'ICPI Certified & Insured',
      heroBadge: 'ICPI CERTIFIED • ANN ARBOR & SE MICHIGAN',
      heroHeadlineLine1: 'HARDSCAPING & DRAINAGE IN',
      heroHeadlineLine2: 'SOUTHEAST MICHIGAN',
      heroSubheadline:
        'Fix standing water for good and turn your yard into an outdoor living space—engineered drainage, paver patios, retaining walls, and plantings.',
      serviceTypeLabel: 'DESIGN + BUILD CREW',
      proofEyebrow: 'THE STONEBROOK DIFFERENCE',
      proofHeading: 'DRY YARDS & SOLID STONEWORK',
      proofBody:
        'Founded by Nate Holloway, Stonebrook Outdoor solves the drainage and grading issues other landscapers cover up with mulch. Every paver patio and retaining wall is built on open-graded stone that drains cleanly year-round.',
      servicesHeroIntro:
        "Southeast Michigan's hardscaping and drainage specialists. From French drains and re-grading to custom paver patios and boulder walls.",
      commercialAudienceCopy:
        'Commercial bed renovations, drainage remediation, retention-basin grading, and low-maintenance stone entryways.',
      residentialAudienceCopy:
        'Soggy backyard, sinking paver walkway, or blank builder-grade yard? We design and build durable, low-maintenance outdoor spaces.',
      workIntroCopy:
        'Real drainage fixes, paver patios, retaining walls, and yard transformations across Ann Arbor and Southeast Michigan.',
    },
    owner: {
      firstName: 'Nate',
      fullName: 'Nate Holloway',
      jobTitle: 'Owner & ICPI Hardscape Installer',
    },
    contact: {
      phone: '734-555-0163',
      phoneE164: '+17345550163',
      email: 'hello@stonebrookoutdoor.com',
      hours: 'Mon-Fri 7:30a-6:00p, Sat 8:00a-2:00p',
      shortHours: 'Mon-Fri: 7:30am - 6pm',
      openingHours: {
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '07:30',
        closes: '18:00',
      },
    },
    location: {
      city: 'Ann Arbor',
      state: 'Michigan',
      stateCode: 'MI',
      country: 'US',
      primaryRegion: 'Ann Arbor and Southeast Michigan',
      shortRegion: 'Ann Arbor & SE MI',
      regionShortName: 'SE Michigan',
      regionFullName: 'Southeast Michigan',
      serviceRadius: '35-mile radius',
      faqServiceRadius: '35+ miles',
      extendedRegions: 'Washtenaw, Livingston, and Western Wayne counties',
      mobileCoverageIntro:
        'Based in Ann Arbor, our landscape and hardscape crews serve a 35-mile radius across Washtenaw and neighboring counties.',
      cities: [
        'Ann Arbor',
        'Saline',
        'Dexter',
        'Ypsilanti',
        'Brighton',
        'Canton',
        'Plymouth',
        'Milan',
      ],
      geo: {
        latitude: 42.2808,
        longitude: -83.743,
      },
    },
    credentials: {
      bbbLabel: 'BBB Accredited',
      bbbAccreditedSince: '2024-03-05',
      bbbAccreditedDisplay: 'March 5, 2024',
      bbbAccreditedMonthYear: 'March 2024',
      bbbRating: 'A+ Industry Rating',
      bbbProfileUrl: 'https://www.bbb.org',
      awsTitle: 'ICPI CERTIFIED',
      awsDetail: 'Interlocking Concrete Pavement Institute Installer',
      awsRoleBadge: 'ICPI HARDSCAPE PRO',
      insuranceTitle: '$2M GENERAL LIABILITY',
      insuranceDetail: 'Full residential & commercial landscape coverage',
      licensedStatus: 'Licensed & Fully Insured',
    },
    social: {
      facebook: 'https://www.facebook.com',
      facebookReviews: 'https://www.facebook.com',
      googleReviews: 'https://www.google.com',
      bbbReviews: 'https://www.bbb.org',
    },
    seo: {
      defaultKeywords:
        'landscaping Ann Arbor, French drain installation Michigan, paver patio installer, retaining walls SE Michigan, yard grading drainage',
      pages: {
        home: {
          title: 'Landscaping, Drainage & Hardscaping in Ann Arbor | Stonebrook Outdoor',
          description:
            'ICPI-certified paver patios, retaining walls, French drains, yard grading, and landscape installations in Ann Arbor & SE Michigan.',
        },
        services: {
          title: 'Hardscaping, Drainage & Landscaping Services | Stonebrook Outdoor',
          description:
            'French drains, downspout burial, paver patios, retaining walls, sod, and full landscape makeovers in SE Michigan.',
        },
        work: {
          title: 'Outdoor Living & Drainage Portfolio | Stonebrook Outdoor',
          description:
            'Explore completed paver patios, retaining walls, and backyard drainage projects in Ann Arbor, MI.',
        },
        about: {
          title: 'About Nate Holloway | Stonebrook Outdoor Ann Arbor',
          description:
            'Meet Nate Holloway, ICPI-certified hardscape installer and owner of Stonebrook Outdoor.',
        },
        reviews: {
          title: 'Client Reviews | Stonebrook Outdoor Landscaping & Drainage',
          description:
            'Read verified reviews from Ann Arbor and Southeast Michigan homeowners.',
        },
        faq: {
          title: 'Landscaping & Drainage FAQ | Stonebrook Outdoor',
          description:
            'Answers about French drains, paver base prep, retaining wall engineering, sod, and project timelines.',
        },
        quote: {
          title: 'Request a Landscape or Drainage Quote | Stonebrook Outdoor',
          description:
            'Schedule a free on-site consultation for hardscaping, drainage, or landscaping in Ann Arbor, MI.',
        },
      },
    },
    trustBar: {
      bbbBadgeLabel: 'BBB Accredited Business',
      items: [
        'ICPI Hardscape Certified',
        '5-Year Hardscape Warranty',
        'Serving Ann Arbor & SE MI',
      ],
    },
    valueProps: [
      {
        icon: 'truck',
        title: 'SOLVE WATER FIRST',
        description:
          'Laser-leveled swales, buried downspouts, and geotextile-wrapped French drains that move water away from your foundation.',
      },
      {
        icon: 'shield',
        title: '5-YEAR HARDSCAPE WARRANTY',
        description:
          'Open-graded crushed stone bases and polymeric sand joints that resist heaving, settling, and weeds.',
      },
      {
        icon: 'tag',
        title: 'TRANSPARENT PROPOSALS',
        description:
          'Clear 2D layout, exact material specs, and itemized pricing before we bring a machine onto your lawn.',
      },
    ],
    coreServices: [
      {
        id: 'drainage-grading',
        title: 'FRENCH DRAINS & GRADING',
        summary:
          'Buried downspouts, catch basins, dry wells, and positive-slope re-grading to eliminate standing water.',
      },
      {
        id: 'paver-patios',
        title: 'PAVER PATIOS & WALKWAYS',
        summary:
          'Unilock and Techo-Bloc patios, front walkways, firepits, and outdoor kitchen pads built to ICPI specs.',
      },
      {
        id: 'retaining-walls',
        title: 'RETAINING & SEAT WALLS',
        summary:
          'Engineered segmental block and natural boulder walls with geogrid reinforcement and wall drainage.',
      },
      {
        id: 'landscape-install',
        title: 'PLANTINGS & BED REHAB',
        summary:
          'Native Michigan perennials, privacy evergreens, steel/stone edging, and fresh hardwood mulch or river rock.',
      },
      {
        id: 'sod-lawn',
        title: 'SOD & LAWN RENOVATION',
        summary:
          'Screened topsoil grading, fresh Kentucky bluegrass sod, and hydroseeding after drainage or construction.',
      },
      {
        id: 'outdoor-lighting',
        title: 'LOW-VOLTAGE LIGHTING',
        summary:
          'Solid-brass LED path lights, step risers, and tree uplighting on smart astronomical timers.',
      },
    ],
    services: [
      {
        id: 'drainage-grading',
        title: 'DRAINAGE & YARD GRADING',
        description:
          'Permanent water management using Schedule 40/SDR-35 pipe, washed stone, and laser-checked slope—never flimsy corrugated tubing.',
        bullets: [
          'Geotextile-wrapped French drains & yard catch basins',
          'Underground gutter downspout extensions with pop-ups',
          'Foundation re-grading and swale shaping',
        ],
        image: imgSkidSteer,
      },
      {
        id: 'paver-patios',
        title: 'PAVER PATIOS & OUTDOOR LIVING',
        description:
          'Custom paver patios, walkways, and firepit gathering zones built on deep compacted stone bases.',
        bullets: [
          'Unilock & Techo-Bloc permeable or traditional pavers',
          'Built-in gas or wood-burning firepits and seat walls',
          'Polymeric joint sand to lock pavers and block weeds',
        ],
        image: precisionMiterWeld,
      },
      {
        id: 'retaining-walls',
        title: 'RETAINING WALLS & STEPS',
        description:
          'Turn sloped yards into usable flat lawn with properly drained, geogrid-reinforced retaining walls.',
        bullets: [
          'Segmental concrete block and natural limestone boulders',
          'Clean stone backfill and perforated drain tile standard',
          'Integrated stone steps and low-voltage tread lights',
        ],
        image: trailerGussetAfterWelded,
      },
      {
        id: 'landscape-install',
        title: 'PLANTING & BED TRANSFORMATIONS',
        description:
          'Clean, low-maintenance front and backyard plantings tailored to sun, shade, and deer pressure.',
        bullets: [
          'Overgrown shrub tear-out and bed reshaping',
          'Hardy Michigan natives, hydrangeas, and privacy arborvitae',
          'Commercial-grade edging, triple-shred mulch, or river rock',
        ],
        image: serviceMobileWelding,
      },
      {
        id: 'sod-lawn',
        title: 'SOD & TOPSOIL RESTORATION',
        description:
          'Instant green lawns with screened compost-blend topsoil and farm-fresh cut sod.',
        bullets: [
          'Old turf stripping and compacted-clay aeration',
          'Screened topsoil leveling and starter fertilizer',
          'Fresh Michigan-grown sod laid tight and rolled',
        ],
        image: truckFrameAfterComplete,
      },
      {
        id: 'outdoor-lighting',
        title: 'ARCHITECTURAL OUTDOOR LIGHTING',
        description:
          'Warm-white 2700K solid-brass LED fixtures that highlight stonework, steps, and mature trees.',
        bullets: [
          'Under-cap wall lights, path lights, and tree uplights',
          'Stainless steel multi-tap transformers with app control',
          'Lifetime fixture warranty on brass housings',
        ],
        image: imgHandrail,
      },
    ],
    operatingPrinciples: {
      heading: 'THE CODE I WORK BY',
      intro:
        'Great landscaping looks sharp on day one—and still drains, holds grade, and stays level five winters later.',
      items: [
        {
          number: '01',
          title: 'GRAVITY NEVER LIES',
          description:
            'Every drainage pipe and patio slope is shot with a rotary laser so water goes where it belongs.',
        },
        {
          number: '02',
          title: 'REAL BASE DEPTH',
          description:
            '8–12 inches of compacted aggregate under walkways and patios—never pavers tossed on sand.',
        },
        {
          number: '03',
          title: 'RESPECT YOUR PROPERTY',
          description:
            'Protective plywood mats over driveways and clean daily staging while we work.',
        },
        {
          number: '04',
          title: '5-YEAR WORKMANSHIP',
          description:
            'If a paver settles or a wall shifts within 5 years, we come back and reset it free.',
        },
      ],
    },
    whyChooseUs: [
      { title: 'DRAINAGE EXPERTS', description: 'Fix wet yards permanently with rigid pipe.' },
      { title: '5-YEAR WARRANTY', description: 'Hardscapes backed against settling or heaving.' },
      { title: 'CLEAN FINISH', description: 'Fresh topsoil and seed on every disturbed edge.' },
    ],
    capabilities: [
      { label: 'CERTIFICATION', value: 'ICPI Pro' },
      { label: 'DRAIN PIPE', value: 'SDR-35 Rigid' },
      { label: 'WARRANTY', value: '5-Yr Hardscape' },
      { label: 'DESIGN', value: '2D Plan Incl.' },
    ],
    faq: {
      updatedYear: '2026',
      groups: [
        {
          title: 'CAPABILITIES',
          items: [
            {
              question: 'Why do you use rigid SDR-35 pipe instead of black corrugated pipe?',
              answer:
                'Rigid SDR-35 pipe will not crush under mowers, holds a true laser slope without low bellies, and can be snaked or jetted decades from now.',
            },
            {
              question: 'Do you do weekly lawn mowing?',
              answer:
                'We focus exclusively on design-build installations—drainage, hardscaping, retaining walls, sod, and landscape renovations—so our crew stays dedicated to your project.',
            },
            {
              question: 'How long does a typical paver patio take?',
              answer:
                'Most 300–500 sq ft paver patios take 4 to 6 working days from excavation to final polymeric sand and lawn touch-up.',
            },
          ],
        },
        {
          title: 'PRICING',
          items: [
            {
              question: 'Do you charge for an estimate?',
              answer:
                'Initial site visits and written estimates are free across our SE Michigan service area.',
            },
            {
              question: 'Can we phase a larger backyard project over two seasons?',
              answer:
                'Absolutely. We often complete grading, drainage, and the main patio first, leaving conduits and sleeves ready for future lighting or plantings.',
            },
          ],
        },
      ],
      serviceAreaCards: [
        {
          eyebrow: 'COVERAGE',
          question: 'WHERE DOES STONEBROOK OUTDOOR WORK?',
          answer:
            'We serve Ann Arbor, Saline, Dexter, Ypsilanti, Brighton, Canton, Plymouth, and surrounding SE Michigan communities.',
        },
        {
          eyebrow: 'WARRANTY',
          question: 'WHAT DOES YOUR HARDSCAPE WARRANTY COVER?',
          answer:
            'All paver patios, walkways, and retaining walls carry a 5-year workmanship warranty against structural shifting or base settlement.',
        },
      ],
      schedulingCards: [
        {
          title: 'CONSULTATION',
          description: 'On-site laser grade check and project walk-through within 3–5 days.',
        },
        {
          title: 'DESIGN + QUOTE',
          description: 'Itemized written proposal with material samples delivered in 48 hours.',
        },
        {
          title: 'SPRING/FALL BOOKING',
          description: 'Book early for spring drainage fixes and summer patio openings.',
        },
      ],
      ctaDescription:
        'Ready to dry out your yard or build a custom patio in Ann Arbor? Request a free estimate from Stonebrook Outdoor.',
    },
    quoteForm: {
      jobTypes: [
        { value: 'drainage', label: 'French drain / Yard grading' },
        { value: 'patio', label: 'Paver patio / Walkway' },
        { value: 'retaining-wall', label: 'Retaining / Seat wall' },
        { value: 'plantings', label: 'Landscape beds & plantings' },
        { value: 'sod', label: 'Sod / Lawn renovation' },
        { value: 'lighting', label: 'Outdoor LED lighting' },
        { value: 'other', label: 'Other outdoor project' },
      ],
      materials: [
        { value: 'pavers', label: 'Concrete Pavers' },
        { value: 'natural-stone', label: 'Natural Stone / Boulders' },
        { value: 'drainage-soil', label: 'Drainage / Topsoil / Sod' },
        { value: 'unsure', label: 'Need recommendations' },
      ],
      urgencyOptions: [
        { value: 'emergency', label: 'Active Water / Flooding Issue' },
        { value: 'this-week', label: 'As soon as possible' },
        { value: 'this-month', label: 'This month' },
        { value: 'flexible', label: 'Planning ahead' },
      ],
      serviceToJobType: {
        'drainage-grading': 'drainage',
        'paver-patios': 'patio',
        'retaining-walls': 'retaining-wall',
        'landscape-install': 'plantings',
        'sod-lawn': 'sod',
        'outdoor-lighting': 'lighting',
      },
      responseTimeText: '24 hours',
      emailSubjectPrefix: 'Stonebrook Outdoor Quote Request',
    },
  },

  handymanRemodel: {
    company: {
      name: 'Craftline Home',
      nameFirst: 'Craftline',
      nameAccent: 'Home',
      tagline:
        'Dependable home repair, finish carpentry, drywall, flooring, and kitchen & bath updates done cleanly on schedule.',
      url: 'https://craftlinehomepro.com',
      ogImage: '/og-image.jpg',
      priceRange: '$$',
      licensedBadge: 'Licensed & Insured',
      heroBadge: 'LICENSED CONTRACTOR • CLEVELAND WEST SIDE',
      heroHeadlineLine1: 'HOME REPAIR & REMODELING',
      heroHeadlineLine2: 'CLEVELAND WEST SIDE',
      heroSubheadline:
        'From punch-list carpentry and door replacements to tile showers and kitchen refreshes—craftsman-grade work without the big-contractor wait.',
      serviceTypeLabel: 'DEDICATED CRAFTSMAN',
      proofEyebrow: 'THE CRAFTLINE DIFFERENCE',
      proofHeading: 'FINISH CARPENTRY STANDARDS ON EVERY JOB',
      proofBody:
        'Founded by Ryan Callahan, Craftline Home bridges the gap between unreliable handymen and overbooked general contractors. Tight miters, dust-controlled prep, and clear communication from estimate to final walkthrough.',
      servicesHeroIntro:
        "Cleveland's West Side craftsman for home repairs, finish carpentry, and kitchen & bath updates. One dependable pro for your whole project list.",
      commercialAudienceCopy:
        'Make-ready turns, office trim and door repairs, drywall patching, and fixture upgrades for landlords and local shops.',
      residentialAudienceCopy:
        'Need a bathroom vanity and tile refresh, sticking exterior door replaced, or a full honey-do list knocked out in one visit?',
      workIntroCopy:
        'Real kitchen refreshes, bath remodels, built-ins, and finish carpentry across Lakewood, Westlake, and Cleveland West Side.',
    },
    owner: {
      firstName: 'Ryan',
      fullName: 'Ryan Callahan',
      jobTitle: 'Owner & Lead Finish Carpenter',
    },
    contact: {
      phone: '216-555-0185',
      phoneE164: '+12165550185',
      email: 'ryan@craftlinehomepro.com',
      hours: 'Mon-Fri 8:00a-5:30p, Sat by appointment',
      shortHours: 'Mon-Fri: 8am - 5:30pm',
      openingHours: {
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '17:30',
      },
    },
    location: {
      city: 'Westlake',
      state: 'Ohio',
      stateCode: 'OH',
      country: 'US',
      primaryRegion: 'Westlake and Cleveland West Side',
      shortRegion: 'Cleveland West Side',
      regionShortName: 'West Side',
      regionFullName: 'Cleveland West Side',
      serviceRadius: '25-mile radius',
      faqServiceRadius: '25+ miles',
      extendedRegions: 'Cuyahoga and eastern Lorain counties',
      mobileCoverageIntro:
        'Based in Westlake with a fully outfitted finish-carpentry van, I serve homeowners within a 25-mile radius across the West Side.',
      cities: [
        'Westlake',
        'Lakewood',
        'Rocky River',
        'Bay Village',
        'Avon',
        'Avon Lake',
        'North Olmsted',
        'Fairview Park',
      ],
      geo: {
        latitude: 41.4553,
        longitude: -81.9179,
      },
    },
    credentials: {
      bbbLabel: 'BBB Accredited',
      bbbAccreditedSince: '2024-09-01',
      bbbAccreditedDisplay: 'September 1, 2024',
      bbbAccreditedMonthYear: 'September 2024',
      bbbRating: 'A+ Industry Rating',
      bbbProfileUrl: 'https://www.bbb.org',
      awsTitle: 'EPA LEAD-SAFE CERTIFIED',
      awsDetail: 'Certified for Pre-1978 Historic Homes & Renovations',
      awsRoleBadge: 'LICENSED HOME CONTRACTOR',
      insuranceTitle: '$2M GENERAL LIABILITY',
      insuranceDetail: 'Bonded and insured for interior & exterior remodeling',
      licensedStatus: 'Licensed, Bonded & Insured',
    },
    social: {
      facebook: 'https://www.facebook.com',
      facebookReviews: 'https://www.facebook.com',
      googleReviews: 'https://www.google.com',
      bbbReviews: 'https://www.bbb.org',
    },
    seo: {
      defaultKeywords:
        'handyman Westlake OH, finish carpentry Lakewood, bathroom remodel Cleveland West Side, kitchen backsplash tile, home repair contractor',
      pages: {
        home: {
          title: 'Home Repair, Carpentry & Kitchen/Bath Updates | Craftline Home',
          description:
            'Dependable handyman, finish carpentry, drywall, and kitchen/bath updates in Westlake, Lakewood & Cleveland West Side. Call 216-555-0185.',
        },
        services: {
          title: 'Handyman, Carpentry & Remodeling Services | Craftline Home',
          description:
            'Kitchen & bath updates, custom trim & doors, drywall repair, LVP flooring, and deck repairs across Cleveland West Side.',
        },
        work: {
          title: 'Remodeling & Carpentry Portfolio | Craftline Home',
          description:
            'Inspect real kitchen refreshes, bath updates, built-ins, and trim work in Westlake and Lakewood, OH.',
        },
        about: {
          title: 'About Ryan Callahan | Craftline Home Cleveland West Side',
          description:
            'Meet Ryan Callahan, finish carpenter and owner of Craftline Home serving Westlake and Lakewood, OH.',
        },
        reviews: {
          title: 'Homeowner Reviews | Craftline Home Repair & Remodeling',
          description:
            'Read verified reviews from Cleveland West Side homeowners.',
        },
        faq: {
          title: 'Home Repair & Remodeling FAQ | Craftline Home',
          description:
            'Common questions about small-job minimums, kitchen/bath timelines, dust control, and material sourcing.',
        },
        quote: {
          title: 'Request a Home Repair or Remodel Quote | Craftline Home',
          description:
            'Send photos of your punch list or remodel project for a fast, clear estimate in Westlake & Cleveland West Side.',
        },
      },
    },
    trustBar: {
      bbbBadgeLabel: 'BBB Accredited Business',
      items: [
        'EPA Lead-Safe Certified',
        'Clean Dust-Controlled Work',
        'Serving Cleveland West Side',
      ],
    },
    valueProps: [
      {
        icon: 'truck',
        title: 'ON-TIME & COMMUNICATIVE',
        description:
          'Text confirmation the evening before, punctual arrival, and daily progress updates on multi-day remodels.',
      },
      {
        icon: 'shield',
        title: 'FLOOR & DUST PROTECTION',
        description:
          'Ram Board floor runners, HEPA vacuum extractors on saws, and a swept-clean room at the end of every day.',
      },
      {
        icon: 'tag',
        title: 'FIXED-PRICE TRANSPARENCY',
        description:
          'Written line-item estimates before work begins—no open-ended hourly surprises or hidden trips to the hardware store.',
      },
    ],
    coreServices: [
      {
        id: 'bath-updates',
        title: 'BATHROOM UPDATES',
        summary:
          'Vanities, tile showers, waterproof backer systems, wainscoting, exhaust fans, and glass doors.',
      },
      {
        id: 'kitchen-refresh',
        title: 'KITCHEN REFRESHES',
        summary:
          'Tile backsplashes, cabinet hardware, under-cabinet lighting, butcher block, and trim upgrades.',
      },
      {
        id: 'finish-carpentry',
        title: 'FINISH CARPENTRY & DOORS',
        summary:
          'Pre-hung interior/exterior doors, crown molding, baseboards, mudroom lockers, and custom built-ins.',
      },
      {
        id: 'drywall-paint',
        title: 'DRYWALL & INTERIOR REPAIR',
        summary:
          'Seamless plaster and drywall patching after plumbing leaks, ceiling repairs, and crisp trim painting.',
      },
      {
        id: 'flooring-stairs',
        title: 'FLOORING & STAIR TREADS',
        summary:
          'Waterproof LVP, engineered hardwood, oak stair treads, and squeak-free subfloor repairs.',
      },
      {
        id: 'deck-exterior',
        title: 'DECKS & EXTERIOR ROT',
        summary:
          'Composite deck board swaps, railing upgrades, fascia/soffit rot repair, and storm door installs.',
      },
    ],
    services: [
      {
        id: 'bath-updates',
        title: 'BATHROOM REMODELS & UPDATES',
        description:
          'Refresh dated bathrooms with waterproof Schluter/Kerdi tile systems, new vanities, and crisp trim.',
        bullets: [
          'Custom tiled tub surrounds and walk-in showers',
          'Vanity, faucet, mirror, and toilet installation',
          'LVP or porcelain tile floors with heated mat option',
        ],
        image: stainlessFlangeWeldment,
      },
      {
        id: 'kitchen-refresh',
        title: 'KITCHEN UPDATES & BACKSPLASHES',
        description:
          'High-impact kitchen upgrades that modernize your space in days instead of months.',
        bullets: [
          'Subway, herringbone, and zellige tile backsplashes',
          'Cabinet alignment, soft-close hinges, and hardware',
          'Range hood venting, shelving, and trim carpentry',
        ],
        image: precisionMiterWeld,
      },
      {
        id: 'finish-carpentry',
        title: 'FINISH CARPENTRY & BUILT-INS',
        description:
          'Tight miters, scribed cabinets, and solid-core doors installed with genuine trim-carpenter care.',
        bullets: [
          'Mudroom benches, cubbies, and fireplace built-ins',
          'Interior, exterior, and pocket door replacements',
          'Baseboards, casing, shiplap, and board-and-batten',
        ],
        image: imgHandrail,
      },
      {
        id: 'drywall-paint',
        title: 'DRYWALL & PLASTER REPAIR',
        description:
          'Invisible repairs for plumbing cutouts, settled cracks, and water-damaged ceilings in older homes.',
        bullets: [
          'Skim coating and feathered drywall patches',
          'Popcorn ceiling removal and smooth refinishing',
          'HEPA dust-extracted sanding and primer/paint finish',
        ],
        image: serviceMobileWelding,
      },
      {
        id: 'flooring-stairs',
        title: 'FLOORING & STAIRWAYS',
        description:
          'Quiet, level floors and updated wood stairways with modern balusters and handrails.',
        bullets: [
          'LVP, laminate, and engineered hardwood installation',
          'Subfloor leveling and squeak elimination',
          'Oak stair treads, risers, and iron baluster updates',
        ],
        image: trailerGussetAfterWelded,
      },
      {
        id: 'deck-exterior',
        title: 'DECK REPAIRS & EXTERIOR TRIM',
        description:
          'Stop wood rot before it spreads—PVC trim replacements, deck boards, railings, and porch steps.',
        bullets: [
          'Rot-proof Azek/PVC exterior door trim and sills',
          'Composite or cedar deck board and stair rebuilds',
          'Storm doors, weatherstripping, and porch railings',
        ],
        image: truckFrameAfterComplete,
      },
    ],
    operatingPrinciples: {
      heading: 'THE CODE I WORK BY',
      intro:
        'Inviting a contractor into your home requires trust. I treat your house with the same respect I treat my own.',
      items: [
        {
          number: '01',
          title: 'CRAFTSMAN DETAIL',
          description:
            'Tight joints, level lines, and proper waterproofing behind the tile where nobody sees it.',
        },
        {
          number: '02',
          title: 'CLEAN EVERY EVENING',
          description:
            'Tools stacked neatly, walkways vacuumed, and zero drywall dust tracked through the house.',
        },
        {
          number: '03',
          title: 'HONEST SCOPE',
          description:
            'If we open a wall and find a surprise, we pause, show you photos, and agree on the fix first.',
        },
        {
          number: '04',
          title: '2-YEAR WORKMANSHIP',
          description:
            'Every repair and remodel is backed by a 2-year workmanship warranty.',
        },
      ],
    },
    whyChooseUs: [
      { title: 'SMALL OR LARGE', description: 'Half-day punch lists to full bath remodels.' },
      { title: 'HEPA DUST CONTROL', description: 'Clean job sites inside occupied homes.' },
      { title: '2-YEAR WARRANTY', description: 'Craftsmanship we proudly stand behind.' },
    ],
    capabilities: [
      { label: 'SPECIALTY', value: 'Finish Trim' },
      { label: 'DUST CONTROL', value: 'HEPA Extract' },
      { label: 'CERTIFIED', value: 'EPA Lead-Safe' },
      { label: 'WARRANTY', value: '2-Year Labor' },
    ],
    faq: {
      updatedYear: '2026',
      groups: [
        {
          title: 'CAPABILITIES',
          items: [
            {
              question: 'Do you take small handyman punch lists as well as remodels?',
              answer:
                'Yes. We book half-day and full-day repair visits for punch lists (doors, drywall, trim, fixtures) as well as multi-day kitchen and bathroom updates.',
            },
            {
              question: 'Can you help me pick out tile, vanities, or doors?',
              answer:
                'Yes. We give you exact rough-opening sizes and proven brand recommendations so everything fits cleanly when it arrives.',
            },
            {
              question: 'Are you certified to work on older pre-1978 homes?',
              answer:
                'Yes. Craftline Home is EPA Lead-Safe RRP certified and experienced with Lakewood and Rocky River plaster-and-lath homes.',
            },
          ],
        },
        {
          title: 'PRICING',
          items: [
            {
              question: 'Is there a minimum visit charge for small repairs?',
              answer:
                'Yes, our minimum service call covers up to 2 hours of skilled labor—ideal for bundling 2–3 small items on your list.',
            },
            {
              question: 'Can you quote from photos?',
              answer:
                'Yes. Send photos and rough dimensions in our quote form for a fast preliminary estimate within 24 hours.',
            },
          ],
        },
      ],
      serviceAreaCards: [
        {
          eyebrow: 'COVERAGE',
          question: 'WHAT AREAS DO YOU SERVE?',
          answer:
            'Craftline Home serves Westlake, Lakewood, Rocky River, Bay Village, Avon, Avon Lake, North Olmsted, and Fairview Park.',
        },
        {
          eyebrow: 'SCHEDULING',
          question: 'HOW FAR OUT ARE YOU BOOKING?',
          answer:
            'Small repair visits typically book within 1–2 weeks; bathroom and kitchen updates schedule 2–4 weeks out.',
        },
      ],
      schedulingCards: [
        {
          title: 'PUNCH LISTS',
          description: 'Half-day and full-day blocks to knock out multiple repairs at once.',
        },
        {
          title: 'KITCHEN & BATH',
          description: 'Dedicated sequential scheduling—we stay on your job until it is done.',
        },
        {
          title: 'PHOTO QUOTES',
          description: 'Upload photos online for a written estimate within 24 hours.',
        },
      ],
      ctaDescription:
        'Ready to cross off your home repair list or refresh a bath on the West Side? Request a free quote from Craftline Home.',
    },
    quoteForm: {
      jobTypes: [
        { value: 'bath', label: 'Bathroom update / Tile' },
        { value: 'kitchen', label: 'Kitchen refresh / Backsplash' },
        { value: 'carpentry', label: 'Carpentry / Trim / Doors' },
        { value: 'drywall', label: 'Drywall / Plaster repair' },
        { value: 'flooring', label: 'Flooring / Stairs' },
        { value: 'deck', label: 'Deck / Exterior rot repair' },
        { value: 'punch-list', label: 'General handyman punch list' },
        { value: 'other', label: 'Other home project' },
      ],
      materials: [
        { value: 'interior', label: 'Interior Finish / Drywall' },
        { value: 'tile-stone', label: 'Tile / Bath / Kitchen' },
        { value: 'wood-trim', label: 'Wood / Trim / Doors' },
        { value: 'exterior', label: 'Exterior / Deck / Rot' },
      ],
      urgencyOptions: [
        { value: 'emergency', label: 'Urgent Repair / Leak Damage' },
        { value: 'this-week', label: 'Next 1–2 weeks' },
        { value: 'this-month', label: 'This month' },
        { value: 'flexible', label: 'Flexible / Planning ahead' },
      ],
      serviceToJobType: {
        'bath-updates': 'bath',
        'kitchen-refresh': 'kitchen',
        'finish-carpentry': 'carpentry',
        'drywall-paint': 'drywall',
        'flooring-stairs': 'flooring',
        'deck-exterior': 'deck',
      },
      responseTimeText: '24 hours',
      emailSubjectPrefix: 'Craftline Home Quote Request',
    },
  },
} satisfies Record<string, SiteConfig>;

export type TradePresetKey = keyof typeof TRADE_PRESETS;
