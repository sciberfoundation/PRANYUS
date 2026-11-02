import type { Program, ProgramCategory } from "../types/program";

export const programCategories: ProgramCategory[] = [
  { slug: "health", name: "Health", kicker: "Care and awareness", description: "Community-led health initiatives focused on awareness, prevention, access to information, and timely support.", accent: "primary" },
  { slug: "education", name: "Education", kicker: "Learning and opportunity", description: "Education support, coaching, counselling, and guidance for students from rural and tribal communities.", accent: "secondary" },
  { slug: "environment", name: "Environment", kicker: "River and forest stewardship", description: "Community participation in protecting the Narmada, local forests, biodiversity, and the Maikal region.", accent: "turquoise" },
  { slug: "livelihood", name: "Livelihood", kicker: "Skills and self-reliance", description: "Documented efforts in sustainable livelihood, agriculture, vermicompost, mushroom cultivation, and tribal art.", accent: "saffron" },
];

export const programs: Program[] = [
  {
    slug: "nirog-nari", category: "health", title: "Mission Nirog Naari", status: "published", sourcePages: [10, 11],
    shortDescription: "A community-led menstrual health and hygiene initiative working with women and girls in rural and tribal communities.",
    overview: "Launched on 22 March 2020, Mission Nirog Naari promotes menstrual health knowledge, dignity, and access to support. The source describes work across tribal and rural communities in Madhya Pradesh.",
    objectives: ["Promote scientific understanding and healthy menstrual hygiene practices.", "Create safe spaces for open community conversations and awareness.", "Connect women and girls with hygiene resources, consultation, and health services."],
    activities: ["Village-level awareness sessions and educational workshops.", "Nirog Naari Kendras and community health camps.", "Adolescent education and community leadership activities.", "Bleed with Dignity and World Menstrual Hygiene Day activities."],
    outcomes: ["The source reports community outreach and health interventions, and describes an ambition to expand community centres in remote tribal villages."],
    metrics: [{ value: "8", label: "Nirog Naari Kendras established" }, { value: "104", label: "Awareness camps conducted" }, { value: "22", label: "Health camps organised" }, { value: "24,750+", label: "Sanitary pads distributed" }, { value: "10,235+", label: "Women and girls reached" }],
  },
  {
    slug: "sickle-cell-awareness", category: "health", title: "Sickle Cell Awareness", status: "published", sourcePages: [11, 12],
    shortDescription: "Community and school awareness about sickle cell anaemia, screening, genetic counselling, and informed decisions.",
    overview: "PRANYUS reports working on sickle cell anaemia awareness since 2023–24. The initiative shares information about causes, prevention, screening, and management, with specific attention to young people and newly married couples.",
    objectives: ["Explain the genetic nature of sickle cell anaemia.", "Encourage screening among young people and newly married couples.", "Provide basic genetic counselling and information for informed decision-making.", "Increase awareness about prevention, early detection, and management."],
    activities: ["Awareness programmes in schools and communities.", "Genetic counselling and awareness sessions.", "Information encouraging individuals and couples to understand their genetic status through screening."],
    outcomes: ["The source describes ongoing community-based awareness and screening encouragement. It gives no program-specific beneficiary totals or measured clinical outcomes."],
  },
  {
    slug: "snake-bite-awareness", category: "health", title: "Snakebite Prevention & Awareness", status: "published", sourcePages: [12, 13, 14],
    shortDescription: "A rural and tribal community initiative promoting snakebite prevention, correct first aid, safe rescue, and timely medical care.",
    overview: "Since 2016, PRANYUS has worked on snakebite prevention and response in Anuppur and Dindori districts. Its approach combines scientific awareness, community training, emergency response, and reptile conservation.",
    objectives: ["Prevent snakebites and promote timely medical treatment.", "Challenge myths and unscientific responses to snakebite.", "Build local capacity for safe rescue and emergency response.", "Protect both people and snakes."],
    activities: ["Community awareness camps and practical demonstrations.", "First-aid information and training.", "Training for local youth, Kotwars, ASHA workers, teachers, health workers, and volunteers.", "Safe snake rescue and emergency referral coordination."],
    outcomes: ["The source describes stronger local preparedness and reports a contribution to snakebite prevention, emergency response, and reptile conservation."],
    metrics: [{ value: "500+", label: "Awareness camps conducted" }, { value: "4,700", label: "Snake rescues conducted" }, { value: "45", label: "Lives rescued" }, { value: "6,500+", label: "People reached" }],
  },
  {
    slug: "blood-donation", category: "health", title: "Blood Donation & Rakt Prerak", status: "published", sourcePages: [14, 15, 16],
    shortDescription: "Volunteer-led emergency blood donor connections and community donation camps, with a dedicated youth facilitator wing.",
    overview: "PRANYUS describes individual donations for urgent cases and periodic blood donation camps. The Rakt Prerak team reaches out to potential donors, shares information, and helps connect patients with timely voluntary donations.",
    objectives: ["Support timely blood access for people who need transfusions.", "Encourage voluntary blood donation and address common myths.", "Connect willing donors with urgent and continuing patient needs."],
    activities: ["Individual donor coordination for emergency cases.", "Community blood donation camps.", "Rakt Prerak volunteer outreach and donor engagement."],
    outcomes: ["The PDF includes a program impact snapshot. These figures are reproduced as stated and are not medical outcome claims.", "A patient-support total is omitted: the source gives conflicting figures (more than 1,200 in the narrative and 64 in the impact snapshot) that need organizational confirmation."],
    metrics: [{ value: "1,423 units", label: "Blood collected" }, { value: "641", label: "Voluntary donors mobilised" }, { value: "426", label: "First-time donors engaged" }, { value: "213", label: "Frequent donors retained" }],
    image: { src: "/images/programs/blood-donation-infographic.png", alt: "Blood donation programme infographic from the PRANYUS source document", kind: "infographic" },
  },
  {
    slug: "swami-vivekanand-coaching", category: "education", title: "Swami Vivekananda Coaching Classes", status: "published", sourcePages: [16, 17, 18],
    shortDescription: "Free academic support and entrance examination preparation for children from tribal and rural villages of Pushparajgarh.",
    overview: "Part of the Share Education Program, the coaching classes support foundational learning and prepare students for admissions to residential schools and other educational institutions.",
    objectives: ["Provide free academic support to tribal and rural students.", "Strengthen foundational learning, particularly English and Mathematics.", "Prepare students for residential school entrance examinations.", "Build confidence, discipline, leadership, and communication skills."],
    activities: ["Academic support and coaching.", "Preparation for Jawahar Navodaya Vidyalayas, Eklavya Model Residential Schools, Kanya Shiksha Parisar, Krida Parisar, and other institutions.", "Foundational learning and personality development."],
    outcomes: ["The PDF reports coaching and admission figures for the Share Education Program as a whole; it does not split the total by individual coaching centre or cohort."],
    image: { src: "/images/programs/share-education-infographic.png", alt: "Share Education Program infographic from the PRANYUS source document", kind: "infographic" },
  },
  {
    slug: "career-counselling", category: "education", title: "Career Counselling & Higher Education Guidance", status: "published", sourcePages: [17, 18],
    shortDescription: "Guidance to help students explore courses, universities, examinations, scholarships, and career pathways.",
    overview: "The initiative supports informed education and career choices through counselling, mentorship, and information about opportunities including CUET, NCET, and NET.",
    objectives: ["Bridge information gaps around higher education and careers.", "Help students make informed choices based on their interests, abilities, and aspirations.", "Support access to information about universities, entrance examinations, and scholarships."],
    activities: ["Career counselling and higher education guidance.", "Information about courses, universities, entrance examinations, and scholarships.", "Guidance on career pathways and relevant examinations."],
    outcomes: ["The source reports career counselling and admission figures within the combined Share Education Program. It does not provide a separate outcome breakdown for this page."],
  },
  {
    slug: "mentorship", category: "education", title: "Student Mentorship", status: "needs-review", sourcePages: [16, 17, 18],
    shortDescription: "Mentorship is named as part of PRANYUS’s Share Education Program.",
    contentNote: "The source mentions mentorship as part of education guidance but does not describe a standalone mentorship initiative. Please provide its scope, activities, eligibility, and verified outcomes before publishing detailed program claims.",
  },
  {
    slug: "narmada-swacchata", category: "environment", title: "Narmada Swachhata", status: "published", sourcePages: [19, 20, 21],
    shortDescription: "A community movement for Narmada ghat cleanliness, pollution prevention, responsible waste management, and public awareness.",
    overview: "The initiative began with young volunteers cleaning the Narmada ghats at Ram Ghat, Amarkantak, in 2012–13. PRANYUS later shifted emphasis from cleaning alone to preventing pollution, raising awareness, and encouraging shared responsibility.",
    objectives: ["Promote cleanliness of the Narmada River and its ghats.", "Prevent pollution and protect the river and surrounding environment.", "Encourage responsible waste disposal among communities and visitors.", "Strengthen community participation in river conservation."],
    activities: ["Volunteer ghat-cleaning activities and public occasions.", "Awareness through videos, posters, banners, and campaigns.", "Community engagement promoting responsible waste practices."],
    outcomes: ["The source says ghat cleaning and maintenance in Amarkantak are now undertaken by the municipal administration, describing this as a transition toward institutional responsibility."],
  },
  {
    slug: "plantation", category: "environment", title: "Plantation", status: "needs-review", sourcePages: [20, 21],
    shortDescription: "Plantation is listed among PRANYUS’s environmental activities.",
    contentNote: "The source material available here does not provide a distinct plantation-program description, objectives, locations, dates, or verified tree counts. Please provide approved program details and photographs before this page is expanded.",
  },
  {
    slug: "forest-fire-awareness", category: "environment", title: "Forest Fire Prevention, Awareness & Quick Action", status: "published", sourcePages: [22, 23],
    shortDescription: "Community awareness and rapid response to forest-fire risks in the Maikal region.",
    overview: "Focused on forest-fringe villages during the dry season, the initiative combines community awareness, responsible forest-resource use, local knowledge, and timely response. A Quick Action Team responds to reported incidents in coordination with communities and the Forest Department.",
    objectives: ["Prevent forest fires through awareness and environmental education.", "Promote forest, wildlife, and biodiversity conservation.", "Identify local risks through traditional knowledge and community participation.", "Strengthen rapid reporting and coordination with the Forest Department."],
    activities: ["School sessions and community discussions.", "Collaboration with local knowledge holders to identify fire risks.", "Quick Action Team response to reported incidents."],
    outcomes: ["The source reports a considerable decline in forest-fire incidents in south-eastern Amarkantak over the past two years, without giving a count or measurement period."],
  },
  {
    slug: "narmada-samvaad", category: "environment", title: "Narmada Samvaad", status: "published", sourcePages: [23, 24],
    shortDescription: "Dialogue on the Narmada’s spiritual, cultural, ecological, and social significance, with an emphasis on youth engagement.",
    overview: "The source describes the initiative as Maa Narmada Vimarsh. It creates platforms for dialogue and knowledge-sharing about the river, regional culture, biodiversity, climate, agriculture, Narmada Parikrama, and river cleanliness.",
    objectives: ["Build awareness of the Narmada’s spiritual, cultural, ecological, and social significance.", "Encourage informed dialogue and appreciation of regional heritage and biodiversity.", "Strengthen collective responsibility for the river’s ecological health and continuity."],
    activities: ["Seminars, discussions, and lectures.", "Collaborative programmes with educational and social institutions.", "Youth-focused dialogue and knowledge-sharing."],
    outcomes: ["The source describes a platform for dialogue and shared responsibility; it provides no participant totals or measured outcomes."],
  },
  {
    slug: "sustainable-agriculture", category: "livelihood", title: "Sustainable Agriculture", status: "needs-review", sourcePages: [25],
    shortDescription: "Sustainable agriculture is identified as a livelihood area in PRANYUS’s project structure.",
    contentNote: "The source discusses vermicompost training and sustainable farming, but does not describe a separate sustainable-agriculture program. Please confirm the program’s scope, activities, and approved language.",
  },
  {
    slug: "mushroom-farming", category: "livelihood", title: "Maikal Organic Mushroom Farming", status: "published", sourcePages: [24, 25],
    shortDescription: "A mushroom cultivation and training initiative based at Village Bijauri, near PRANYUS’s regional office.",
    overview: "The source describes a mushroom production centre called Maikal Organic Mushroom, established to promote livelihood opportunities among tribal communities, landless families, and small farmers in the Amarkantak region.",
    objectives: ["Promote sustainable livelihood and self-employment opportunities.", "Share practical mushroom cultivation and production-management knowledge.", "Encourage local entrepreneurship among tribal communities, small farmers, and landless families."],
    activities: ["Operate the documented 800-bed mushroom production unit.", "Conduct training for local community members and farmers.", "Host training and exposure visits for students, entrepreneurs, and aspiring farmers."],
    outcomes: ["The source says several trained farmers established cultivation units and began production. It also notes appreciation from the Ministry of Tribal Affairs, Government of India."],
    metrics: [{ value: "800-bed", label: "Mushroom production unit described in the source" }],
  },
  {
    slug: "vermicompost", category: "livelihood", title: "Vermicompost", status: "published", sourcePages: [25],
    shortDescription: "Training that helps farmers turn locally available organic material into vermicompost for farming.",
    overview: "PRANYUS describes training farmers to use cow dung and organic household waste to produce vermicompost. The initiative is presented as a sustainable and affordable farming practice for tribal communities.",
    objectives: ["Promote sustainable and affordable farming practices.", "Encourage use of locally available organic materials.", "Reduce dependence on costly chemical fertilizers and support soil health."],
    activities: ["Training on vermicompost production.", "Practical use of cow dung and organic household waste.", "Support for farmers producing surplus compost for sale."],
    outcomes: ["The source says some farmers produce vermicompost at larger scale and sell surplus as an additional income source. It provides no production or income figures."],
  },
  {
    slug: "tribal-art-promotion", category: "livelihood", title: "Gond Art Promotion", status: "published", sourcePages: [25],
    shortDescription: "Workshops and market connections that support Gond artists and the continuation of the region’s artistic heritage.",
    overview: "The source describes PRANYUS as organizing Gond painting workshops and skill-development activities, and connecting selected tribal artists with exhibitions, fairs, markets, and events.",
    objectives: ["Connect younger generations with the region’s Gond artistic tradition.", "Create wider opportunities for rural artists.", "Support preservation and development of traditional artistic heritage."],
    activities: ["Gond painting workshops and skill-development activities.", "Connecting selected artists with exhibitions, fairs, markets, and public events."],
    outcomes: ["The source states these efforts have helped many artists expand their markets and increase income; no participant or income figures are provided."],
  },
];

export function getCategory(slug: string) {
  return programCategories.find((category) => category.slug === slug);
}

export function getProgramsByCategory(slug: string) {
  return programs.filter((program) => program.category === slug);
}

export function getProgram(category: string, slug: string) {
  return programs.find((program) => program.category === category && program.slug === slug);
}
