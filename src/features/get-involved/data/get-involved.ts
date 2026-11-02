import type { InquiryFormDefinition, InquiryKind, ParticipationRoute, WorkArea } from "../types/get-involved";

export const workAreas: WorkArea[] = [
  { title: "Health", href: "/projects/health", description: "Community health awareness, menstrual health, sickle-cell and snakebite awareness, and voluntary blood donation activities." },
  { title: "Education", href: "/projects/education", description: "Education support, coaching, counselling, and guidance for learners." },
  { title: "Environment", href: "/projects/environment", description: "Narmada cleanliness, environmental awareness, and forest-fire response activities." },
  { title: "Livelihood", href: "/projects/livelihood", description: "Community livelihood work involving mushroom cultivation, vermicompost, and Gond art." },
];

export const opportunities = [
  { title: "Volunteer With Us", href: "/get-involved/volunteer", description: "Share your interests and skills for possible community-based participation.", icon: "HeartHandshake" },
  { title: "Internship Opportunities", href: "/get-involved/internship", description: "Express interest in learning alongside PRANYUS activities. No vacancies or dates are confirmed.", icon: "GraduationCap" },
  { title: "Partner With Us", href: "/get-involved/partner", description: "Explore possible academic, knowledge, technical, or institutional collaboration.", icon: "Handshake" },
  { title: "CSR Collaboration", href: "/get-involved/csr", description: "Discuss potential collaboration across documented work areas.", icon: "Building2" },
  { title: "Donate", href: "/donate", description: "Review the current contribution information and confirmed payment availability.", icon: "CircleDollarSign" },
] as const;

const identityFields = [
  { name: "fullName", label: "Full name", type: "text", required: true },
  { name: "email", label: "Email address", type: "email", required: true },
  { name: "phone", label: "Phone number", type: "tel", placeholder: "Include country code if outside India" },
] as const;

export const inquiryForms: Record<InquiryKind, InquiryFormDefinition> = {
  volunteer: {
    title: "Volunteer expression of interest",
    description: "Share your interests. This form is a local preview only and cannot send your inquiry yet.",
    fields: [
      ...identityFields,
      { name: "city", label: "City", type: "text" },
      { name: "area", label: "Area of interest", type: "select", required: true, options: ["Health awareness", "Education", "Environment", "Livelihood", "Community engagement", "Event support"] },
      { name: "skills", label: "Relevant skills", type: "textarea" },
      { name: "availability", label: "Availability", type: "text", placeholder: "For example, weekends or a few hours each month" },
      { name: "experience", label: "Previous volunteering experience", type: "textarea" },
      { name: "message", label: "Message", type: "textarea", required: true },
    ],
  },
  internship: {
    title: "Internship expression of interest",
    description: "PRANYUS has not confirmed current internship vacancies, duration, stipend, or certificate terms. This form is not connected.",
    fields: [
      ...identityFields,
      { name: "institution", label: "Institution", type: "text", required: true },
      { name: "course", label: "Course or degree", type: "text" },
      { name: "area", label: "Area of interest", type: "select", required: true, options: ["Health", "Education", "Environment", "Livelihood", "Community development"] },
      { name: "skills", label: "Relevant skills", type: "textarea" },
      { name: "duration", label: "Preferred duration", type: "text", placeholder: "For example, 4 weeks" },
      { name: "availability", label: "Availability", type: "text" },
      { name: "message", label: "Message", type: "textarea", required: true },
    ],
  },
  partner: {
    title: "Partnership inquiry",
    description: "Possible collaboration areas are based on PRANYUS’s documented work. This inquiry form is not connected.",
    fields: [
      { name: "organization", label: "Organization name", type: "text", required: true },
      { name: "contactPerson", label: "Contact person", type: "text", required: true },
      { name: "designation", label: "Designation", type: "text" },
      { name: "email", label: "Email address", type: "email", required: true },
      { name: "phone", label: "Phone number", type: "tel", placeholder: "Include country code if outside India" },
      { name: "organizationType", label: "Organization type", type: "select", options: ["Academic institution", "Non-profit organization", "Community group", "Government institution", "Company", "Other"] },
      { name: "area", label: "Area of interest", type: "select", required: true, options: ["Health", "Education", "Environment", "Livelihood", "Knowledge or technical support", "Other"] },
      { name: "collaboration", label: "Proposed collaboration", type: "textarea" },
      { name: "message", label: "Message", type: "textarea", required: true },
    ],
  },
  csr: {
    title: "CSR collaboration inquiry",
    description: "This form records an expression of interest only. CSR eligibility, statutory qualifications, and project funding are not confirmed here.",
    fields: [
      { name: "organization", label: "Organization name", type: "text", required: true },
      { name: "contactPerson", label: "Contact person", type: "text", required: true },
      { name: "designation", label: "Designation", type: "text" },
      { name: "email", label: "Official email address", type: "email", required: true },
      { name: "phone", label: "Phone number", type: "tel", placeholder: "Include country code if outside India" },
      { name: "area", label: "CSR interest area", type: "select", required: true, options: ["Health", "Education", "Environment", "Livelihood"] },
      { name: "collaboration", label: "Proposed collaboration", type: "textarea", required: true },
      { name: "budget", label: "Indicative budget (optional)", type: "text", placeholder: "Optional; no commitment is implied" },
      { name: "message", label: "Message", type: "textarea" },
    ],
  },
};

export const participationDetails: Record<ParticipationRoute, { title: string; intro: string; points: string[]; note: string }> = {
  volunteer: {
    title: "Volunteer With PRANYUS",
    intro: "PRANYUS’s documented work is community-based and spans health, education, environment, and livelihood. You can share an interest in contributing; no specific volunteer openings are confirmed here.",
    points: ["Health awareness", "Education activities", "Environment and river cleanliness", "Livelihood initiatives", "Community engagement", "Event support"],
    note: "Proposed inquiry steps: express interest, share relevant information, allow PRANYUS to review the inquiry, and wait for the organization to contact suitable applicants. PRANYUS has not confirmed this as its formal recruitment procedure.",
  },
  internship: {
    title: "Internship Opportunities",
    intro: "Students may express interest in learning about PRANYUS’s community work. This is an expression-of-interest page, not a vacancy announcement; no open positions, deadlines, duration, stipend, certificate, or placement terms have been verified.",
    points: ["Health awareness and outreach", "Education support", "Environment and conservation activities", "Livelihood initiatives", "Community-based development"],
    note: "Proposed inquiry steps: share your institution, interests, relevant skills, and availability; PRANYUS may review and contact suitable applicants. This is not a confirmed application process. Resume upload is not offered because no secure upload service is configured.",
  },
  partner: {
    title: "Partner With PRANYUS",
    intro: "PRANYUS works alongside communities and has documented institutional and community collaborations. Organizations can express interest in exploring a possible partnership; this page does not announce a confirmed opportunity or commitment.",
    points: ["Program collaboration across the four work areas", "Academic or knowledge exchange", "Institutional collaboration", "Community partnerships", "Technical support"],
    note: "Existing institutional relationships described in PRANYUS source material are not presented here as endorsements or as proof that a new partnership is available.",
  },
  csr: {
    title: "CSR & Institutional Collaboration",
    intro: "Organizations can express interest in discussing possible community development collaboration with PRANYUS. No project eligibility, CSR qualification, budget, or funding arrangement is confirmed on this page.",
    points: ["Health awareness activities", "Educational initiatives", "Environmental activities", "Livelihood initiatives"],
    note: "Any collaboration requires direct organizational review. This page makes no claim about eligibility under a specific legal provision, tax treatment, or expected project outcomes.",
  },
};
