import {
  HeroData,
  WhoWeAreData,
  ProgramItem,
  InstitutionData,
  ImpactMetric,
  StoryOfChange,
  ChangemakerInitiative,
  PartnerItem,
  NewsItem,
  DonateSectionData,
} from "../types/home";

export const heroData: HeroData = {
  title: "Nurturing Communities, Protecting Nature",
  hindiTitle: "प्रकृति और समुदाय का समग्र विकास",
  subtitle: "Pranam Narmada Yuva Sangh — Grassroots Social Action Since 2014",
  description:
    "Rooted in the sacred Maikal range of Amarkantak, PRANYUS empowers rural and tribal communities across Central India through community-led initiatives in Health, Education, Environment, and Livelihood.",
  primaryCta: {
    label: "Explore Our Work",
    href: "#programs",
  },
  secondaryCta: {
    label: "Get Involved",
    href: "#donate-now",
  },
  posterImage: "/images/logo/pranyus-logo.jpg",
  videoSrc: "/videos/hero-background.mp4",
};

export const whoWeAreData: WhoWeAreData = {
  eyebrow: "About PRANYUS",
  title: "From a Small Idea to a Sustained Journey of Service",
  hindiTitle: "एक विचार से सेवा की निरंतर यात्रा",
  quote: "Nar Seva, Narayan Seva — Service to humanity as service to the Divine.",
  foundedYear: 2014,
  originPlace: "Amarkantak, Madhya Pradesh",
  paragraphs: [
    "The journey of Pranam Narmada Yuva Sangh (PRANYUS) began in 2014 in Amarkantak, the sacred origin of the Narmada River, nestled in the Maikal mountain range. The organisation emerged from a shared concern among students of Indira Gandhi National Tribal University (IGNTU) and local youth for the cleanliness of the Narmada, the preservation of indigenous tribal culture, and the protection of regional biodiversity.",
    "Formally established on 6 February 2014 on the occasion of Narmada Janmotsav, PRANYUS has grown under the guidance of noted educationist Dr. Prabir Sarkar and founder Dr. Vikas Chandel. Today, our initiatives connect research, university scholars, and grassroots community members across eastern Madhya Pradesh.",
  ],
  cta: {
    label: "Read Our Full Story",
    href: "/about",
  },
  keyHighlights: [
    {
      title: "Grassroots Leadership",
      desc: "Community-driven solutions rooted in local participation and traditional indigenous knowledge.",
    },
    {
      title: "Academic & Field Connect",
      desc: "Founded by IGNTU scholars, connecting higher education with practical tribal welfare.",
    },
    {
      title: "Four Core Pillars",
      desc: "Focused action in Health, Education, Environment, and Livelihood generation.",
    },
    {
      title: "POSH Compliant",
      desc: "Maintains an active Internal Complaints Committee under the POSH Act 2013 for safe spaces.",
    },
  ],
};

export const programsData: ProgramItem[] = [
  {
    id: "health",
    pillar: "Pillar 01",
    title: "Health & Well-being",
    hindiTitle: "स्वास्थ्य एवं जन-कल्याण",
    tagline: "Dignity, Prevention, and Timely Medical Care",
    description:
      "Community-led healthcare programs addressing critical health challenges in rural and tribal belts of Madhya Pradesh.",
    keyInitiatives: [
      "Mission Nirog Naari (Menstrual health & community Kendras)",
      "Sickle Cell Anaemia screening & genetic counselling",
      "Snake Bite Mitigation & scientific emergency response",
      "Rakt Prerak Voluntary Blood Donation Network",
    ],
    cta: {
      label: "Explore Health Initiatives",
      href: "/projects/health",
    },
    statsHighlight: "24,750+ sanitary pads & 1,423 blood units mobilized",
    accentColor: "primary",
    infographicPath: "/images/programs/blood-donation-infographic.png",
  },
  {
    id: "education",
    pillar: "Pillar 02",
    title: "Education & Guidance",
    hindiTitle: "शिक्षा एवं मार्गदर्शन",
    tagline: "Bridging the Gap Between Education and Opportunity",
    description:
      "Empowering tribal and remote rural children through free coaching, entrance preparation, and higher education mentoring.",
    keyInitiatives: [
      "Swami Vivekananda Coaching Classes (JNV & EMRS prep)",
      "Career Counselling & higher education pathways (CUET, NET)",
      "Admissions guidance for Central Universities & residential schools",
      "Mentorship programs for competitive examinations",
    ],
    cta: {
      label: "Explore Education Programs",
      href: "/projects/education",
    },
    statsHighlight: "4,986 total student beneficiaries supported",
    accentColor: "secondary",
    infographicPath: "/images/programs/share-education-infographic.png",
  },
  {
    id: "environment",
    pillar: "Pillar 03",
    title: "Environment & Ecology",
    hindiTitle: "पर्यावरण एवं नदी संरक्षण",
    tagline: "Protecting the Sacred Narmada & Maikal Biodiversity",
    description:
      "Grassroots environmental action to preserve the natural ecosystems, water sources, and forests of Amarkantak.",
    keyInitiatives: [
      "Narmada Swachhata (Riverfront pollution prevention movement)",
      "Mass community plantation & afforestation drives",
      "Forest Fire Awareness & community Quick Action Team",
      "Maa Narmada Vimarsh (Cultural & ecological river dialogue)",
    ],
    cta: {
      label: "Explore Environmental Action",
      href: "/projects/environment",
    },
    statsHighlight: "Municipal administration now undertakes ghat cleaning",
    accentColor: "turquoise",
  },
  {
    id: "livelihood",
    pillar: "Pillar 04",
    title: "Livelihood & Tribal Art",
    hindiTitle: "आजीविका एवं जनजातीय कला",
    tagline: "Self-Reliance, Sustainable Farming & Cultural Pride",
    description:
      "Creating sustainable, dignified employment models for landless families, small farmers, and traditional tribal artists.",
    keyInitiatives: [
      "Maikal Organic Mushroom (800-bed unit in Village Bijauri)",
      "Vermicompost production & chemical-free agriculture",
      "Promoting Gond Art & empowering GI-tagged tribal artists",
      "Farmer training & local self-employment workshops",
    ],
    cta: {
      label: "Explore Livelihood Initiatives",
      href: "/projects/livelihood",
    },
    statsHighlight: "800-bed mushroom production & Tribal Affairs recognition",
    accentColor: "accent",
  },
];

export const institutionData: InstitutionData = {
  name: "Swami Vivekanand Vidyarthi Bhavan",
  hindiName: "स्वामी विवेकानंद विद्यार्थी भवन",
  location: "Village Lalpur (Near Amarkantak), Madhya Pradesh",
  description:
    "An affordable, supportive residential facility established by PRANYUS to support economically disadvantaged and tribal students pursuing higher education at Indira Gandhi National Tribal University (IGNTU). Grounded in the principles of education, self-reliance, and community service, resident scholars receive lodging and contribute their time to teach children in neighboring villages.",
  highlights: [
    "Affordable lodging for deserving tribal scholars at risk of discontinuing education",
    "Culture of peer learning, character development, and academic support",
    "Residents actively tutor underprivileged children in surrounding villages",
    "Preparation for government competitive examinations and service roles",
  ],
  facilityPhases: [
    {
      phase: "Phase 1 (Completed)",
      status: "Active",
      details: "Ground floor with four rooms, dining hall, kitchen, kitchen garden, sanitation facilities, and borewell water.",
    },
    {
      phase: "Phase 2 (Underway)",
      status: "Expansion Needed",
      details: "Constructing the first-floor expansion to accommodate additional bright tribal scholars for the upcoming academic session.",
    },
  ],
  cta: {
    label: "Explore Vidyarthi Bhavan",
    href: "/institutions/swami-vivekanand-vidyarthi-bhavan",
  },
  achievementHighlight: {
    studentName: "Shyam Masram",
    achievement: "Selected in MP Police Special Support Unit",
    detail: "The source says PRANYUS guidance and encouragement supported his MP Police recruitment preparation.",
  },
};

/**
 * 100% Verified Impact Numbers
 * Sourced strictly from Website Main.pdf (Pages 11, 13, 15, 18).
 * Never estimated or generated.
 */
export const verifiedImpactMetrics: ImpactMetric[] = [
  {
    id: "pads-distributed",
    metricNumber: "24,750+",
    numericValue: 24750,
    suffix: "+",
    label: "Sanitary Pads Distributed",
    hindiLabel: "सेनेटरी पैड वितरण",
    category: "Health",
    detail: "Distributed through Mission Nirog Naari across rural and tribal villages (PDF pg. 11)",
  },
  {
    id: "women-reached",
    metricNumber: "10,235+",
    numericValue: 10235,
    suffix: "+",
    label: "Women & Girls Reached",
    hindiLabel: "महिलाएं एवं किशोरियां लाभान्वित",
    category: "Health",
    detail: "Supported through 104 awareness camps & 22 health camps (PDF pg. 11)",
  },
  {
    id: "education-beneficiaries",
    metricNumber: "4,986",
    numericValue: 4986,
    label: "Total Education Beneficiaries",
    hindiLabel: "शिक्षा कार्यक्रम लाभार्थी",
    category: "Education",
    detail: "1,016 coached, 3,652 counselled, and 266+ school/college admissions (PDF pg. 18)",
  },
  {
    id: "snake-rescues",
    metricNumber: "4,700",
    numericValue: 4700,
    label: "Safe Snake Rescues Conducted",
    hindiLabel: "सुरक्षित सर्प रेस्क्यू",
    category: "Environment",
    detail: "Preventing snakebite mortality and protecting wildlife in Anuppur & Dindori (PDF pg. 13)",
  },
  {
    id: "blood-units",
    metricNumber: "1,423",
    numericValue: 1423,
    label: "Units of Blood Mobilized",
    hindiLabel: "यूनिट रक्तदान संग्रह",
    category: "Health",
    detail: "641 voluntary donors mobilized by Rakt Prerak team for sickle cell patients (PDF pg. 15)",
  },
  {
    id: "lives-rescued",
    metricNumber: "45",
    numericValue: 45,
    label: "Human Lives Saved from Snakebite",
    hindiLabel: "सर्पदंश से बचाए गए जीवन",
    category: "Environment",
    detail: "Through rapid first-aid response and emergency medical transportation (PDF pg. 13)",
  },
];

export const storiesOfChange: StoryOfChange[] = [
  {
    id: "sukanya",
    title: "A Lifeline of Blood & Hope",
    personName: "Sukanya (12 Years Old)",
    roleOrContext: "Sickle Cell Disease Patient",
    location: "District Hospital, Anuppur",
    narrative:
      "Suffering from severe sickle cell disease requiring repeated blood transfusions, access to continuous care seemed out of reach for Sukanya's family of six. During a regular hospital outreach visit, Rakt Prerak Sanju connected with her family. Today, Sukanya receives regular transfusions from PRANYUS volunteer donors, giving her the health and strength to pursue her dream of becoming a doctor.",
    quote: "Blood is not enough to cure such patients, but it gives enough relief to look forward to life hopefully.",
    category: "Health",
    verifiedSource: "Website Main.pdf, Page 15",
  },
  {
    id: "ghanshyam-kewat",
    title: "Compassion in Action: 4 Years of Regular Donation",
    personName: "Ghanshyam Kewat (36 Years Old)",
    roleOrContext: "Voluntary Regular Blood Donor",
    location: "Maikal Region, Madhya Pradesh",
    narrative:
      "When Ghanshyam first met the PRANYUS team, he had little idea about genetic blood disorders like Sickle Cell Anaemia and Thalassemia. After learning that young children require repeated life-saving transfusions, he committed to donating regularly. For four consecutive years, he has stood as a reliable lifeline for emergency patient cases.",
    quote: "Nar Sewa is our version of prayer. Helping people in critical moments gives life its true meaning.",
    category: "Health",
    verifiedSource: "Website Main.pdf, Page 15",
  },
  {
    id: "shyam-masram",
    title: "From Lalpur Bhavan to MP Police",
    personName: "Shyam Masram",
    roleOrContext: "B.A. Graduate, IGNTU & Police Officer",
    location: "Mandla District, Madhya Pradesh",
    narrative:
      "Hailing from Mandla district, Shyam pursued his B.A. in Political Science at IGNTU while residing at Swami Vivekanand Vidyarthi Bhavan. With timely guidance, accommodation support, and study mentorship from PRANYUS, he successfully secured a position in the MP Police Special Support Unit within a single year.",
    quote: "His achievement reflects how timely guidance and residential support can help rural youth turn aspirations into reality.",
    category: "Education",
    verifiedSource: "Website Main.pdf, Page 28",
  },
  {
    id: "ram-ghat-movement",
    title: "From a Few Brooms to Administrative Responsibility",
    personName: "Narmada Swachhata Movement",
    roleOrContext: "Riverfront Cleanliness & Public Ownership",
    location: "Ram Ghat, Amarkantak",
    narrative:
      "In 2012–13, a small group of IGNTU students began spending their weekends sweeping and cleaning the ghats of the sacred Narmada with basic brooms. What began as a youth cleaning drive grew into a sustained public awareness campaign, culminating in the municipal administration permanently taking over the formal maintenance and cleaning of the ghats.",
    quote: "Demonstrating how a small community initiative can grow into lasting institutional responsibility.",
    category: "Environment",
    verifiedSource: "Website Main.pdf, Page 19-21",
  },
];

export const youngChangemakers: ChangemakerInitiative[] = [
  {
    title: "Rakt Prerak Volunteer Wing",
    hindiTitle: "रक्त प्रेरक युवा दल",
    role: "50+ Youth Blood Donation Facilitators",
    description:
      "Young volunteers who conduct outreach in colleges and villages, dispelling myths around blood donation and maintaining an emergency donor registry for sickle cell and thalassemia patients.",
    impactNote: "Organized 50+ donation camps and supported 1,200+ hospitalized patients.",
  },
  {
    title: "Quick Action Team for Forest Fires",
    hindiTitle: "वन अग्नि त्वरित प्रतिक्रिया दल",
    role: "Community Fire Watch & Emergency Responders",
    description:
      "Youth from forest-fringe villages trained to identify dry-season fire risks, educate local gatherers, and coordinate rapid response with the MP Forest Department.",
    impactNote: "Led to a notable decline in forest fire incidents across southeastern Amarkantak.",
  },
  {
    title: "Resident Scholar Tutors",
    hindiTitle: "निःशुल्क ग्राम शिक्षा शिक्षण",
    role: "Vidyarthi Bhavan University Scholars",
    description:
      "University students staying at the Bhavan dedicate weekend hours to teaching foundational math, Hindi, and English to children from nearby tribal villages.",
    impactNote: "Bridging the educational divide through peer teaching and mentorship.",
  },
];

export const verifiedPartners: PartnerItem[] = [
  {
    name: "Indira Gandhi National Tribal University (IGNTU)",
    type: "Academic & Founding Institution",
    relationship: "Birthplace of PRANYUS; university students and faculty continue collaborative research and fieldwork.",
    verifiedSource: "Website Main.pdf, Page 5, 26",
  },
  {
    name: "Ministry of Tribal Affairs, Government of India",
    type: "Government Recognition",
    relationship: "Formally recognized and appreciated the Maikal Organic Mushroom production and livelihood model.",
    verifiedSource: "Website Main.pdf, Page 24",
  },
  {
    name: "Ramakrishna Mission, Amarkantak",
    type: "Spiritual & Social Mentorship",
    relationship: "Advisory board association through Swami Adyananda Ji, guiding youth character building.",
    verifiedSource: "Website Main.pdf, Page 8",
  },
  {
    name: "Madhya Pradesh Forest Department & Local Administration",
    type: "Institutional Collaboration",
    relationship: "Active collaboration on forest fire emergency response and municipal ghat cleanliness.",
    verifiedSource: "Website Main.pdf, Page 20, 22",
  },
];

export const verifiedNewsAndUpdates: NewsItem[] = [
  {
    id: "world-menstrual-hygiene-day",
    title: "World Menstrual Hygiene Day & 'Bleed with Dignity' Campaign",
    category: "Health",
    date: "Annual — 28 May",
    summary:
      "Community workshops and adolescent hygiene sessions conducted across tribal schools to dismantle taboos and distribute eco-friendly sanitary pads.",
    link: "/events/workshops",
    isVerified: true,
  },
  {
    id: "narmada-janmotsav",
    title: "Narmada Janmotsav Community Cleanliness & Riverfront Dialogue",
    category: "Environment",
    date: "Annual — 6 February",
    summary:
      "Commemorating the founding day of PRANYUS with widespread river ghat sanitation drives and Maa Narmada Vimarsh discussions in Amarkantak.",
    link: "/events/plantation-drives",
    isVerified: true,
  },
  {
    id: "bhavan-expansion",
    title: "Swami Vivekanand Vidyarthi Bhavan First-Floor Expansion Initiative",
    category: "Institution",
    date: "Upcoming Academic Session",
    summary:
      "Preparation underway to expand residential capacity for deserving tribal students joining IGNTU for higher education.",
    link: "/institutions/swami-vivekanand-vidyarthi-bhavan",
    isVerified: true,
  },
];

export const donateSectionData: DonateSectionData = {
  eyebrow: "Support Our Grassroots Work",
  title: "Every Contribution Strengthens a Village and Protects a Forest",
  hindiMessage: "नर सेवा ही नारायण सेवा है — आपका सहयोग हमारा संबल",
  description:
    "PRANYUS operates with grassroots transparency, community leadership, and strict statutory compliance. Your support directly funds tribal student residences, emergency snakebite kits, menstrual health Kendras, and Narmada conservation.",
  givingPillars: [
    {
      title: "Vidyarthi Bhavan Expansion",
      description: "Support first-floor construction to provide safe lodging for tribal scholars pursuing degrees at IGNTU.",
    },
    {
      title: "Mission Nirog Naari",
      description: "Help establish village Kendras and provide year-round hygienic supplies to tribal women and adolescent girls.",
    },
    {
      title: "Snakebite First-Aid & Rescue",
      description: "Equip rural Kotwars and ASHA workers with life-saving rescue kits and emergency transport assistance.",
    },
    {
      title: "Riverfront & Forestry Vigilance",
      description: "Sponsor community plantation drives and equipment for the forest-fire Quick Action Team in the Maikal range.",
    },
  ],
  primaryCta: {
    label: "Contribute to PRANYUS",
    href: "/donate",
  },
  secondaryCta: {
    label: "Explore Volunteer Opportunities",
    href: "/get-involved/volunteer",
  },
};
