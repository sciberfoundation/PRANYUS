/**
 * PRANYUS Navigation Configuration
 * Centralized, strongly-typed site navigation architecture derived from Website Main.pdf.
 * Follows WCAG 2.2 AA accessibility and editorial design standards.
 */

export interface NavSubItem {
  title: string;
  hindiTitle?: string;
  href: string;
  description: string;
  badge?: string;
  isImplemented?: boolean; // Indicates if the destination page is built or planned
}

export interface NavItem {
  title: string;
  hindiTitle?: string;
  href: string;
  description?: string;
  isPrimaryCta?: boolean;
  children?: NavSubItem[];
  isImplemented?: boolean;
}

export interface FooterSection {
  title: string;
  links: {
    label: string;
    href: string;
    isExternal?: boolean;
    isImplemented?: boolean;
  }[];
}

export interface SocialLink {
  platform: "Facebook" | "Instagram" | "YouTube" | "LinkedIn";
  href: string;
  isVerified: boolean;
  ariaLabel: string;
}

/**
 * Main Primary Navigation Structure
 */
export const navigationItems: NavItem[] = [
  {
    title: "Home",
    hindiTitle: "मुख्य पृष्ठ",
    href: "/",
    isImplemented: true,
  },
  {
    title: "About Us",
    hindiTitle: "हमारे बारे में",
    href: "/about",
    description: "Learn about PRANYUS, our journey, leadership, and founding vision.",
    children: [
      {
        title: "Overview",
        hindiTitle: "अवलोकन",
        href: "/about",
        description: "Grassroots organization dedicated to community empowerment in Central India.",
        isImplemented: true,
      },
      {
        title: "Our Story",
        hindiTitle: "हमारी कहानी",
        href: "/about/our-story",
        description: "From a 2014 student initiative in Amarkantak to a recognized movement.",
        isImplemented: true,
      },
      {
        title: "Founder",
        hindiTitle: "संस्थापक",
        href: "/about/founder",
        description: "Dr. Vikas Chandel — 13 years of grassroots service & social work.",
        isImplemented: true,
      },
      {
        title: "Governing Body",
        hindiTitle: "कार्यकारिणी समिति",
        href: "/about/governing-body",
        description: "Executive committee members and sector leadership.",
        isImplemented: true,
      },
      {
        title: "Advisory Board",
        hindiTitle: "सलाहकार मंडल",
        href: "/about/advisory-board",
        description: "Eminent academicians, Padma Shri awardees, and public figures.",
        isImplemented: true,
      },
      {
        title: "Policies & Committees",
        hindiTitle: "नीतियां एवं समितियां",
        href: "/about/policies-committees",
        description: "POSH Act 2013 Internal Complaints Committee (ICC) & safe workplace standards.",
        badge: "POSH ICC",
        isImplemented: true,
      },
    ],
  },
  {
    title: "Our Work",
    hindiTitle: "हमारे कार्य",
    href: "/projects",
    description: "Four core development domains across rural and tribal communities.",
    children: [
      {
        title: "Health",
        hindiTitle: "स्वास्थ्य",
        href: "/projects/health",
        description: "Mission Nirog Naari, Sickle Cell awareness, Snakebite rescue, and Blood drives.",
        badge: "Pillar 1",
        isImplemented: true,
      },
      {
        title: "Education",
        hindiTitle: "शिक्षा",
        href: "/projects/education",
        description: "Swami Vivekananda coaching classes and higher education guidance.",
        badge: "Pillar 2",
        isImplemented: true,
      },
      {
        title: "Environment",
        hindiTitle: "पर्यावरण",
        href: "/projects/environment",
        description: "Narmada Swachhata, plantation drives, and forest fire quick-action teams.",
        badge: "Pillar 3",
        isImplemented: true,
      },
      {
        title: "Livelihood",
        hindiTitle: "आजीविका",
        href: "/projects/livelihood",
        description: "Maikal organic mushroom farming, vermicompost, and Gond art empowerment.",
        badge: "Pillar 4",
        isImplemented: true,
      },
    ],
  },
  {
    title: "Institutions",
    hindiTitle: "संस्थान",
    href: "/institutions",
    description: "Flagship institutional development facilities.",
    children: [
      {
        title: "Swami Vivekanand Vidyarthi Bhavan",
        hindiTitle: "स्वामी विवेकानंद विद्यार्थी भवन",
        href: "/institutions/swami-vivekanand-vidyarthi-bhavan",
        description: "Supportive residential facility at Lalpur near Amarkantak for deserving tribal scholars.",
        badge: "Flagship",
        isImplemented: true,
      },
    ],
  },
  {
    title: "Impact",
    hindiTitle: "प्रभाव",
    href: "/impact",
    description: "Documented change, community case stories, and SDG alignment.",
    isImplemented: true,
    children: [
      {
        title: "Success Stories",
        hindiTitle: "सफलता की कहानियां",
        href: "/impact/success-stories",
        description: "Grassroots narratives of transformation from our community beneficiaries.",
        isImplemented: true,
      },
      {
        title: "SDG Alignment",
        hindiTitle: "सतत विकास लक्ष्य",
        href: "/impact/sdg-alignment",
        description: "Mapping PRANYUS initiatives to UN Sustainable Development Goals.",
        isImplemented: true,
      },
    ],
  },
  {
    title: "Events",
    hindiTitle: "कार्यक्रम",
    href: "/events",
    description: "Event categories listed in the PRANYUS project outline.",
    isImplemented: true,
    children: [
      {
        title: "Plantation Drives",
        hindiTitle: "वृक्षारोपण अभियान",
        href: "/events/plantation-drives",
        description: "Plantation Drives, a category listed in the project outline.",
        isImplemented: true,
      },
      {
        title: "Youth Festivals",
        hindiTitle: "युवा उत्सव",
        href: "/events/youth-festivals",
        description: "Youth Festivals, a category listed in the project outline.",
        isImplemented: true,
      },
      {
        title: "Workshops",
        hindiTitle: "कार्यशालाएं",
        href: "/events/workshops",
        description: "Workshops, a category listed in the project outline.",
        isImplemented: true,
      },
    ],
  },
  {
    title: "Resources",
    hindiTitle: "संसाधन",
    href: "/resources",
    description: "Browse PRANYUS news, publications, reports, and approved media.",
    children: [
      { title: "Resources Overview", href: "/resources", description: "Browse the complete PRANYUS resource library.", isImplemented: true },
      { title: "News & Updates", href: "/resources/news", description: "Approved organizational news and updates.", isImplemented: true },
      { title: "Blogs", href: "/resources/blogs", description: "Articles authored or approved by PRANYUS.", isImplemented: true },
      { title: "Annual Reports", href: "/resources/annual-reports", description: "Published PRANYUS annual reports.", isImplemented: true },
      { title: "Audit Reports", href: "/resources/audit-reports", description: "Approved financial audit documents.", isImplemented: true },
      { title: "Project Reports", href: "/resources/project-reports", description: "Reports on PRANYUS projects and programmes.", isImplemented: true },
      { title: "Research Papers", href: "/resources/research-papers", description: "Research with verified publication metadata.", isImplemented: true },
      { title: "Brochures", href: "/resources/brochures", description: "Approved PRANYUS information materials.", isImplemented: true },
      { title: "Media Kit", href: "/resources/media-kit", description: "Official identity assets and organization information.", isImplemented: true },
      { title: "Newsletter Archive", href: "/resources/newsletters", description: "Published PRANYUS newsletters.", isImplemented: true },
      { title: "Photo Gallery", href: "/resources/photo-gallery", description: "Approved photographs from PRANYUS activities.", isImplemented: true },
      { title: "Video Gallery", href: "/resources/video-gallery", description: "Videos from official PRANYUS channels.", isImplemented: true },
      { title: "Documentaries", href: "/resources/documentaries", description: "Documentaries produced by or associated with PRANYUS.", isImplemented: true },
    ],
  },
  {
    title: "Get Involved",
    hindiTitle: "सहयोग करें",
    href: "/get-involved",
    description: "Explore participation and collaboration options with PRANYUS.",
    isImplemented: true,
    children: [
      { title: "Overview", href: "/get-involved", description: "Review participation and collaboration options.", isImplemented: true },
      { title: "Volunteer With Us", href: "/get-involved/volunteer", description: "Share interest in possible community-based volunteer activities.", isImplemented: true },
      { title: "Internship Interest", href: "/get-involved/internship", description: "Express interest; current vacancies and terms are not confirmed.", isImplemented: true },
      { title: "Partner With Us", href: "/get-involved/partner", description: "Explore possible academic, knowledge, and institutional collaboration.", isImplemented: true },
      { title: "CSR Collaboration", href: "/get-involved/csr", description: "Discuss potential collaboration; eligibility is not confirmed.", isImplemented: true },
    ],
  },
];

/**
 * Primary Donation Action
 */
export const donateNavItem: NavItem = {
  title: "Donate",
  hindiTitle: "दान करें",
  href: "/donate",
  isPrimaryCta: true,
  isImplemented: true,
};

/**
 * Footer Organization Links
 */
export const footerSections: FooterSection[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/", isImplemented: true },
      { label: "About Us", href: "/about", isImplemented: true },
      { label: "Our Story", href: "/about/our-story", isImplemented: true },
      { label: "Founder", href: "/about/founder", isImplemented: true },
      { label: "Governing Body", href: "/about/governing-body", isImplemented: true },
      { label: "Advisory Board", href: "/about/advisory-board", isImplemented: true },
      { label: "Policies & Committees", href: "/about/policies-committees", isImplemented: true },
      { label: "Design System Preview", href: "/design-system-preview", isImplemented: true },
    ],
  },
  {
    title: "Our Work",
    links: [
      { label: "Health (Nirog Naari)", href: "/projects/health", isImplemented: true },
      { label: "Education (Swami Vivekanand Coaching)", href: "/projects/education", isImplemented: true },
      { label: "Environment (Narmada Swachhata)", href: "/projects/environment", isImplemented: true },
      { label: "Livelihood (Mushroom Farming & Gond Art)", href: "/projects/livelihood", isImplemented: true },
      { label: "Swami Vivekanand Vidyarthi Bhavan", href: "/institutions/swami-vivekanand-vidyarthi-bhavan", isImplemented: true },
    ],
  },
  {
    title: "Get Involved",
    links: [
      { label: "Get Involved", href: "/get-involved", isImplemented: true },
      { label: "Volunteer", href: "/get-involved/volunteer", isImplemented: true },
      { label: "Internships", href: "/get-involved/internship", isImplemented: true },
      { label: "Partner With Us", href: "/get-involved/partner", isImplemented: true },
      { label: "CSR Collaboration", href: "/get-involved/csr", isImplemented: true },
      { label: "Donate", href: "/donate", isImplemented: true },
      { label: "Annual Reports", href: "/resources/annual-reports", isImplemented: true },
      { label: "Audit Reports", href: "/resources/audit-reports", isImplemented: true },
    ],
  },
];

/**
 * Verified Organizational Information
 * Strictly sourced from Website Main.pdf. Unverified details are marked null.
 */
export const siteContactConfig = {
  organizationName: "PRANYUS — Pranam Narmada Yuva Sangh",
  hindiName: "प्रणाम नर्मदा युवा संघ",
  tagline: "Nurturing Communities, Protecting Nature",
  hindiMotto: "प्रणाम नर्मदा सेवा सर्वदा",
  establishedYear: 2014,
  headquarters: "Amarkantak, District Anuppur, Madhya Pradesh, India",
  regionalCenter: "Village Bijauri (Near Amarkantak), Madhya Pradesh",
  operationalDistricts: ["Anuppur", "Dindori", "Shahdol"],
  // Explicitly null until leadership provides verified email/phone
  phone: null as string | null,
  email: null as string | null,
  registrationNumber: null as string | null,
  socialLinks: [
    { platform: "Facebook", href: "https://www.facebook.com/pranyus/", isVerified: true, ariaLabel: "PRANYUS on Facebook" },
    { platform: "Instagram", href: "https://www.instagram.com/pranyus/", isVerified: true, ariaLabel: "PRANYUS on Instagram" },
    { platform: "YouTube", href: "https://www.youtube.com/@pranyusorganisation2079", isVerified: true, ariaLabel: "PRANYUS on YouTube" },
    { platform: "LinkedIn", href: "https://www.linkedin.com/company/pranyus/home/", isVerified: true, ariaLabel: "PRANYUS on LinkedIn" },
  ] as SocialLink[],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy", isImplemented: false },
    { label: "Terms of Service", href: "/terms", isImplemented: false },
    { label: "POSH & ICC Policy", href: "/about/policies-committees", isImplemented: true },
  ],
};

