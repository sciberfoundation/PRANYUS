import type { Program, ProgramCategory } from "../types/program";
import { bloodDonationGalleryPhotos, bloodDonationHeroImage } from "./blood-donation-gallery";
import { nirogNariGalleryPhotos, nirogNariHeroImage } from "./nirog-nari-gallery";
import { narmadaSwacchataGalleryPhotos, narmadaSwacchataHeroImage } from "./narmada-swacchata-gallery";
import { forestFireGalleryPhotos, forestFireHeroImage, plantationGalleryPhotos, plantationHeroImage } from "./plantation-forest-gallery";
import { shareEducationGalleryPhotos, shareEducationHeroImage } from "./share-education-gallery";
import { sickleCellGalleryPhotos, sickleCellHeroImage } from "./sickle-cell-gallery";
import { snakeBiteGalleryPhotos, snakeBiteHeroImage } from "./snake-bite-gallery";

export const programCategories: ProgramCategory[] = [
  { slug: "health", name: "Health", kicker: "Care and awareness", description: "Community-led health initiatives focused on awareness, prevention, access to information, and timely support.", accent: "primary" },
  { slug: "education", name: "Education", kicker: "Learning and opportunity", description: "Education support, coaching, counselling, and guidance for students from rural and tribal communities.", accent: "navy" },
  { slug: "environment", name: "Environment", kicker: "River and forest stewardship", description: "Community participation in protecting the Narmada, local forests, biodiversity, and the Maikal region.", accent: "dark" },
  { slug: "livelihood", name: "Livelihood", kicker: "Skills and self-reliance", description: "Documented efforts in sustainable livelihood, agriculture, vermicompost, mushroom cultivation, and tribal art.", accent: "sky" },
];

export const programs: Program[] = [
  {
    slug: "nirog-nari", category: "health", title: "Mission Nirog Naari", status: "published", sourcePages: [10, 11],
    shortDescription: "A community-led menstrual health and hygiene initiative of Pranam Narmada Yuva Sangh, launched on 22 March 2020.",
    overview: "Mission Nirog Naari is a community-led menstrual health and hygiene initiative of Pranam Narmada Yuva Sangh, launched on 22 March 2020.",
    overviewParagraphs: [
      "Mission Nirog Naari is a community-led menstrual health and hygiene initiative of Pranam Narmada Yuva Sangh, launched on 22 March 2020. Working across tribal and rural communities of Madhya Pradesh, the initiative aims to ensure that every woman and girl experiences menstruation with knowledge, dignity, safety, and freedom.",
      "Beyond providing menstrual hygiene products, Nirog Naari promotes awareness, challenges social taboos, encourages open conversations, and connects women with essential health resources and support.",
    ],
    messageQuote: {
      title: "Our Message",
      lines: [
        "Nirog Naari – Hum Sabki Zimmedari,",
        "Mahawari – Nahi Hai Koi Bimari.",
      ],
    },
    whatWeDo: [
      { title: "Menstrual Health Awareness", description: "Promote scientific understanding and healthy menstrual hygiene practices." },
      { title: "Adolescent Education", description: "Engage school and college students through workshops and awareness sessions." },
      { title: "Access to Hygiene Products", description: "Provide sanitary pads to women and girls in underserved communities." },
      { title: "Nirog Naari Kendras", description: "Establish accessible community spaces for information, consultation, and support." },
      { title: "Health Camps", description: "Connect women with medical professionals, gynaecologists, and healthcare services." },
      { title: "Community Leadership", description: "Empower local women and adolescent girls to become menstrual health advocates." },
    ],
    approachParagraphs: [
      "Nirog Naari follows a community-based approach rooted in local needs and participation. Through village-level interactions, awareness programmes, educational workshops, health camps, and partnerships, we create safe spaces where menstruation can be discussed without hesitation or stigma.",
      "Initiatives like Bleed with Dignity and annual World Menstrual Hygiene Day celebrations on 28 May further strengthen community engagement and awareness.",
    ],
    impactIntro: "Since its launch, Mission Nirog Naari has created meaningful change through sustained community outreach, health interventions, and awareness initiatives.",
    metrics: [
      { value: "8", label: "Nirog Naari Kendras Established" },
      { value: "104", label: "Awareness Camps Conducted" },
      { value: "22", label: "Health Camps Organised" },
      { value: "24,750+", label: "Sanitary Pads Distributed" },
      { value: "10,235+", label: "Women & Girls Reached" },
    ],
    visionParagraphs: [
      "Nirog Naari envisions expanding its community-based centres across remote tribal villages, ensuring that every woman and girl has access to menstrual health information, hygiene resources, consultation, and care.",
      "Our goal is simple: Every woman and girl should be able to menstruate with knowledge, hygiene, freedom, and dignity without fear, shame, or discrimination.",
    ],
    featuredHeroImage: nirogNariHeroImage,
    featuredHeroMeta: {
      eyebrow: "Menstrual Health & Dignity",
      heading: "NIROG NARI – Awareness, Health & Empowerment",
      description: "Creating awareness, encouraging conversations, and promoting better menstrual hygiene practices through education and community engagement.",
    },
    galleryPhotos: nirogNariGalleryPhotos,
  },
  {
    slug: "sickle-cell-awareness", category: "health", title: "Genetic Counselling and Awareness on Sickle Cell Anaemia", status: "published", sourcePages: [11, 12],
    shortDescription: "Community and school awareness on Sickle Cell Anaemia, screening, genetic counselling, and informed family planning.",
    overview: "PRANYUS has been working on Sickle Cell Anaemia awareness since 2023–24.",
    overviewParagraphs: [
      "PRANYUS has been working on Sickle Cell Anaemia awareness since 2023–24. Through this initiative, the organisation conducts awareness programmes in schools and communities to help people understand the causes, prevention, screening, and management of Sickle Cell Anaemia.",
      "Special attention is given to young people and newly married couples. Through genetic counselling and awareness sessions, PRANYUS encourages individuals and couples to undergo Sickle Cell screening and understand their genetic status before planning a family.",
      "Sickle Cell Anaemia is a genetic blood disorder that is prevalent in several districts of eastern Madhya Pradesh. Recognising the importance of early awareness and screening, PRANYUS regularly conducts community-based programmes to support the prevention, control, and better management of the disease.",
    ],
    objectives: [
      "To create awareness about Sickle Cell Anaemia and its genetic nature.",
      "To promote Sickle Cell screening among young people and newly married couples.",
      "To provide basic genetic counselling and information for informed decision-making.",
      "To increase awareness about prevention, early detection, and management.",
      "To encourage communities to take informed steps towards reducing the spread and impact of Sickle Cell Anaemia.",
      "To promote healthier families through awareness and timely screening.",
    ],
    activities: [
      "Awareness programmes in schools and communities.",
      "Genetic counselling and awareness sessions.",
      "Information encouraging individuals and couples to understand their genetic status through screening.",
    ],
    outcomes: ["The source describes ongoing community-based awareness and screening encouragement. It gives no program-specific beneficiary totals or measured clinical outcomes."],
    featuredHeroImage: sickleCellHeroImage,
    featuredHeroMeta: {
      eyebrow: "Health Awareness & Counselling",
      heading: "Raising Awareness, Building Healthier Communities",
      description: "Promoting awareness and education about Sickle Cell through community engagement, healthcare initiatives, and accessible health information.",
    },
    galleryPhotos: sickleCellGalleryPhotos,
  },
  {
    slug: "snake-bite-awareness", category: "health", title: "The Snake Bite Mitigation, Prevention & Awareness Programme", status: "published", sourcePages: [12, 13, 14],
    shortDescription: "Preventing snakebite-related deaths and disabilities across rural and tribal communities in Anuppur and Dindori districts since 2016.",
    overview: "Since 2016, PRANYUS has been working to prevent snakebite-related deaths and disabilities among rural and tribal communities in Anuppur and Dindori districts of Madhya Pradesh.",
    overviewParagraphs: [
      "Since 2016, PRANYUS has been working to prevent snakebite-related deaths and disabilities among rural and tribal communities in Anuppur and Dindori districts of Madhya Pradesh.",
      "The programme promotes scientific awareness about snakes, snakebite prevention, first aid, and timely medical treatment. Through community awareness camps, practical demonstrations, educational materials, and training, PRANYUS empowers local communities to respond effectively to snakebite emergencies.",
      "By training rural youth, Kotwars, ASHA workers, teachers, health workers, and volunteers in safe snake rescue and emergency response, the programme works towards protecting both human lives and wildlife.",
    ],
    whatWeDo: [
      { title: "Community Awareness", description: "Educate communities about venomous and non-venomous snakes, their behaviour, and snakebite prevention." },
      { title: "First-Aid Training", description: "Promote correct first-aid practices and immediate medical attention." },
      { title: "Myth-Busting", description: "Challenge superstitions, faith healing, and unscientific practices surrounding snakebites." },
      { title: "Community Capacity Building", description: "Train local youth, Kotwars, ASHA workers, and volunteers in emergency response." },
      { title: "Safe Snake Rescue", description: "Equip trained community members with snake-rescue kits to ensure human and wildlife safety." },
      { title: "Emergency Response", description: "Strengthen communication, transportation, and referral mechanisms for timely medical care." },
    ],
    impactIntro: "Through sustained awareness, training, and community engagement, PRANYUS has strengthened local preparedness and contributed to saving lives in vulnerable rural and tribal communities. From 2017 onwards, the programme has made a significant contribution towards snakebite prevention, emergency response, and reptile conservation.",
    metrics: [
      { value: "500+", label: "Awareness Camps Conducted" },
      { value: "4,700", label: "Snake Rescues Conducted" },
      { value: "45", label: "Lives Rescued" },
      { value: "6,500+", label: "People Reached" },
    ],
    visionParagraphs: [
      "PRANYUS envisions communities where every individual understands how to prevent snakebites, respond to emergencies, and seek timely medical treatment.",
      "By combining scientific awareness, local leadership, and wildlife conservation, the programme aims to build safer communities where both human lives and snakes are protected.",
      "Our mission is to replace fear with knowledge, myths with science, and delayed responses with life-saving action.",
    ],
    featuredHeroImage: snakeBiteHeroImage,
    featuredHeroMeta: {
      eyebrow: "Safety & Prevention",
      heading: "Stay Aware. Stay Safe. Prevent Snake Bites.",
      description: "Promoting awareness, prevention, and responsible safety practices through community education and outreach initiatives.",
    },
    galleryPhotos: snakeBiteGalleryPhotos,
  },
  {
    slug: "blood-donation", category: "health", title: "Blood Donation Drive & Rakt Prerak", status: "published", sourcePages: [14, 15, 16],
    shortDescription: "Individual donors and blood donation camps delivering timely emergency blood support across Shahdol, Anuppur, and Dindori districts.",
    overview: "Continuous and immediate blood donation support for sickle cell anaemia, thalassemia, and emergency healthcare needs across Shahdol, Anuppur, and Dindori districts.",
    overviewParagraphs: [
      "In continuation with other service-oriented work, the blood donation drive receives continuous and immediate support as a critical healthcare necessity amongst the tribal community, especially with the large number of cases of sickle cell anaemia and thalassemia along with other cases requiring attention and care in Shahdol, Anuppur and Dindori districts.",
      "To strengthen this mission, we have organised a separate wing of a young team of volunteers called the Rakt Prerak Team. This team ensures outreach to youngsters and healthy civilians to motivate them for blood donation and burst myths associated with it. They ensure community bonding, connecting with potential and willing donors in this cause, and timely donation to make sure lives shall be saved without delay and more lives get their deserved chances at life.",
      "As of now at PRANYUS we have more than 50 Rakt Prerak (blood donation facilitators) in our wing and more than 50 blood donation camps have been organised till now with the support of the community, healthcare service providers, and other civil society organisations. More than 1,200 patients received blood and benefitted from such camps, and approximately 100+ patients of thalassemia and sickle cell anaemia received support from these initiatives operated at both individual and mass levels of donation, with many receiving support even now.",
    ],
    whatWeDoTitle: "Blood Donation Categories",
    whatWeDo: [
      {
        title: "a) Individual Donors (Individual Donations)",
        description: "Targeting emergency cases requiring immediate blood donation. During and after COVID-19, this aspect gained momentum with the support of our wing of volunteer donors.",
      },
      {
        title: "b) Blood Donation Camps",
        description: "Organised for mass donation from time to time to ensure no lives shall be lost due to unavailability of blood supply.",
      },
    ],
    impactIntro: "Impact Snapshot from the PRANYUS Blood Donation Drive:",
    metrics: [
      { value: "1,423 Units", label: "Blood Collected" },
      { value: "23", label: "Rakt Prerak" },
      { value: "641", label: "Voluntary Donors Mobilised" },
      { value: "64", label: "Patients Supported" },
      { value: "426", label: "First-Time Donors Engaged" },
      { value: "213", label: "Frequent Donors Retained" },
    ],
    storySection: {
      title: "Not Words, It Is Emotion",
      stories: [
        {
          label: "a) Sukanya, 12 yrs",
          narrative: "Sukanya, 12 yrs., a patient of sickle cell disease has been suffering since she was very young and required repeated blood transfusion, but due to lack of financial resources, access to continuous treatment seemed a far-fetched reality for a family of six. During regular visits to the district hospital, one of our Rakt Prerak, Sanju, met with the girl and her family, and now she is one of our regular receivers of blood from our volunteer donors. Blood is not enough to cure such patients, but it gives enough relief to look forward to life hopefully. Sukanya wants to be a doctor in future.",
        },
        {
          label: "b) Ghanshyam Kewat, 36 years old",
          narrative: "Ghanshyam Kewat, 36 years old, has been a regular donor for 4 years now. When he first came into our contact through one of our wing members, he had very little idea about sickle cell anaemia and thalassemia, but learning more about it—especially the fact that such patients need repeated blood transfusion—encouraged his will and compassion, and consequently he has been one of our permanent and reliable donors at critical moments.",
        },
        {
          label: "c) Pavan Gupta",
          narrative: "Pavan Gupta is a healthcare professional, EC member of our organisation, and a major Rakt Prerak. Pavan ji has maintained professional integrity and helped us identify and support patients in immediate need, thus acting as a bridge for many patients in desperate need of critical attention and support. According to him, Nar Sewa is his own version of prayer, and seeing people with healthcare needs find relief encourages and motivates him further to continue the cause. He has helped more than 100 families till now.",
        },
      ],
    },
    featuredHeroImage: bloodDonationHeroImage,
    featuredHeroMeta: {
      eyebrow: "On the Ground",
      heading: "Every Drop Saves a Life",
      description: "Through voluntary individual donations and community blood donation camps across Shahdol, Anuppur, and Dindori, PRANYUS and the Rakt Prerak team stand beside patients in critical need.",
    },
    galleryPhotos: bloodDonationGalleryPhotos,
    image: { src: "/images/programs/blood-donation-infographic.png", alt: "Blood donation programme infographic from the PRANYUS source document", kind: "infographic" },
  },
  {
    slug: "swami-vivekanand-coaching", category: "education", title: "Swami Vivekananda Coaching Classes", status: "published", sourcePages: [16, 17, 18],
    shortDescription: "Free academic support and entrance examination preparation for children from tribal and rural villages of Pushparajgarh.",
    overview: "Part of the Share Education Program, the coaching classes support foundational learning and prepare students for admissions to residential schools and other educational institutions.",
    objectives: ["Provide free academic support to tribal and rural students.", "Strengthen foundational learning, particularly English and Mathematics.", "Prepare students for residential school entrance examinations.", "Build confidence, discipline, leadership, and communication skills."],
    activities: ["Academic support and coaching.", "Preparation for Jawahar Navodaya Vidyalayas, Eklavya Model Residential Schools, Kanya Shiksha Parisar, Krida Parisar, and other institutions.", "Foundational learning and personality development."],
    outcomes: ["The PDF reports coaching and admission figures for the Share Education Program as a whole; it does not split the total by individual coaching centre or cohort."],
    featuredHeroImage: shareEducationHeroImage,
    featuredHeroMeta: {
      eyebrow: "Share Education Program",
      heading: "Sharing Knowledge, Empowering Futures",
      description: "Creating learning opportunities and spreading knowledge through education, community engagement, and collaborative learning initiatives.",
    },
    galleryPhotos: shareEducationGalleryPhotos,
    image: { src: "/images/programs/share-education-infographic.png", alt: "Share Education Program infographic from the PRANYUS source document", kind: "infographic" },
  },
  {
    slug: "career-counselling", category: "education", title: "Career Counselling & Higher Education Guidance", status: "published", sourcePages: [17, 18],
    shortDescription: "Supporting students in exploring higher education and career opportunities through counselling, mentorship, and guidance.",
    overview: "This initiative supports students in exploring higher education and career opportunities through counselling, mentorship, and guidance.",
    overviewParagraphs: [
      "This initiative supports students in exploring higher education and career opportunities through counselling, mentorship, and guidance.",
      "Students receive information about courses, universities, entrance examinations, scholarships, and career pathways, including opportunities through CUET, NCET, NET, and other relevant examinations.",
      "The programme encourages informed career choices based on students' interests, abilities, and aspirations.",
    ],
    objectives: [
      "Provide free quality education and academic support to tribal and rural students.",
      "Strengthen foundational learning, particularly in English and Mathematics.",
      "Prepare students for residential school entrance examinations and higher education.",
      "Bridge the information gap through career counselling and mentorship.",
      "Promote confidence, leadership, discipline, and personality development.",
      "Enable students to become responsible individuals and contributors to their communities.",
    ],
    impactIntro: "Through sustained academic support, counselling, and mentorship, the Share Education Program has helped thousands of students access better educational and career opportunities. From coaching rural children for residential schools to guiding youth towards universities and employment, the programme is creating pathways for educational advancement and social transformation.",
    metrics: [
      { value: "1,016", label: "Coaching Classes" },
      { value: "3,652", label: "Career Counselling" },
      { value: "27", label: "JNV Admissions" },
      { value: "42", label: "EMRS Admissions" },
      { value: "21", label: "Kanya Shiksha Parisar Admissions" },
      { value: "27", label: "Model School Admissions" },
      { value: "43", label: "Krida Parisar Admissions" },
      { value: "106", label: "Central University Admissions" },
      { value: "52", label: "Government & Non-Government Employment" },
      { value: "4,986", label: "Total Beneficiaries" },
    ],
    visionParagraphs: [
      "PRANYUS envisions a future where no child's educational aspirations are limited by their geographical or economic background.",
      "By connecting students with quality learning, mentorship, and opportunities, the Share Education Program aims to nurture confident, capable, and empowered individuals who can contribute meaningfully to the development of their families, villages, and communities.",
      "Our belief: Education is not just about accessing opportunities; it is about creating individuals who can create opportunities for others.",
    ],
    image: { src: "/images/programs/share-education-infographic.png", alt: "Share Education Program infographic from the PRANYUS source document", kind: "infographic" },
  },
  {
    slug: "narmada-swacchata", category: "environment", title: "Narmada Swachhata", status: "published", sourcePages: [19, 20, 21],
    shortDescription: "A community movement dedicated to keeping the Narmada River and its ghats clean, pollution-free, and sustainably cared for.",
    overview: "Narmada Swachhata is an initiative of PRANYUS dedicated to keeping the Narmada River and its surroundings clean and pollution-free.",
    overviewParagraphs: [
      "Narmada Swachhata is an initiative of PRANYUS dedicated to keeping the Narmada River and its surroundings clean and pollution-free. What started as a small effort by young volunteers cleaning the Narmada ghats in Amarkantak has grown into a broader movement focused on awareness, pollution prevention, responsible waste management, and community participation.",
    ],
    objectives: [
      "To promote cleanliness of the Narmada River and its ghats.",
      "To prevent pollution and protect the river and surrounding environment.",
      "To create awareness about responsible waste disposal.",
      "To promote environmentally responsible behaviour among local communities and visitors.",
      "To encourage community participation in protecting the Narmada.",
    ],
    activities: [
      "Weekend riverfront cleaning drives at Ram Ghat and other Narmada ghats in Amarkantak.",
      "Special cleanliness and awareness drives during major occasions such as Narmada Jayanti, Mahashivratri, Durga Puja, and Ganesh Visarjan.",
      "Pollution-prevention and waste-management outreach extending from Amarkantak to Dindori.",
      "Awareness campaigns using YouTube videos, posters, banners, projectors, and community communication tools.",
      "Direct engagement encouraging visitors and local residents to manage their own waste and keep the riverfront clean.",
      "Collaboration with local communities and civic bodies to strengthen sustained municipal ghat maintenance.",
    ],
    outcomes: [
      "Started with a small group of young volunteers cleaning the Narmada ghats in Amarkantak.",
      "Expanded from direct cleaning activities to pollution prevention and environmental awareness.",
      "Increased public awareness about keeping the Narmada and its surroundings clean.",
      "Uses YouTube video, posters, banners, projectors, and other communication tools to spread awareness.",
      "Contributed to greater administrative responsibility for the cleanliness and maintenance of Narmada ghats.",
      "The cleaning and maintenance of the ghats are now being undertaken by the municipal administration, reflecting a positive and sustainable change.",
      "Demonstrates how a small community initiative can grow into a broader effort for public awareness, community responsibility, and sustainable environmental action.",
    ],
    storySection: {
      title: "Case Story: From a Few Volunteers to a Lasting Change",
      stories: [
        {
          label: "2012–13 to 2014: How the Movement Began",
          narrative: "The story began in 2012–13, when a few students of IGNTU, Amarkantak decided to spend their weekends working for the cleanliness of the Narmada. With a few brooms and basic cleaning materials, they reached Ram Ghat, Amarkantak, and started cleaning the riverfront. What began as a small voluntary effort soon became a regular activity. Volunteers visited the ghats on weekends and during major occasions such as Narmada Jayanti, Mahashivratri, Durga Puja, and Ganesh Visarjan, cleaning the area and encouraging people not to pollute the river. As the work grew, the team decided to organize their efforts more formally. On 6 February 2014, Pranam Narmada Yuva Sangh (PRANYUS) was established.",
        },
        {
          label: "From Community Action to Administrative Change",
          narrative: "The organization continued working from Amarkantak to Dindori on Narmada cleanliness, pollution prevention, and environmental awareness. Over time, PRANYUS realized that simply removing waste could not provide a long-term solution. The focus therefore shifted from direct cleaning to preventing pollution and creating awareness among people, encouraging them to manage their own waste and take responsibility for protecting the Narmada. A significant example of this change can be seen at the Narmada ghats of Amarkantak. The cleaning work that was once carried out by PRANYUS volunteers is now being undertaken and managed by the municipal administration.",
        },
        {
          label: "A Continuing Commitment",
          narrative: "PRANYUS considers this an important outcome of its long-term efforts. It demonstrates how a small community-led initiative can gradually encourage public participation, institutional responsibility, and positive administrative change. What began with a few young volunteers and a few brooms has grown into a continuing effort to prevent pollution, build public awareness, and create a cleaner and more responsible future for the Narmada.",
        },
      ],
    },
    featuredHeroImage: narmadaSwacchataHeroImage,
    featuredHeroMeta: {
      eyebrow: "River Conservation",
      heading: "Clean Narmada, Healthy Future",
      description: "Bringing communities together to promote river cleanliness, environmental responsibility, and sustainable practices.",
    },
    galleryPhotos: narmadaSwacchataGalleryPhotos,
  },
  {
    slug: "plantation", category: "environment", title: "Plantation", status: "published", sourcePages: [20, 21],
    shortDescription: "Community-led environmental conservation, riverfront cleanliness, pollution prevention, and ecological stewardship in the Narmada region.",
    overview: "Narmada Swachhata is an environmental initiative of Pranam Narmada Yuva Sangh (PRANYUS), dedicated to keeping the Narmada River and its surroundings clean and pollution-free.",
    overviewParagraphs: [
      "Narmada Swachhata is an environmental initiative of Pranam Narmada Yuva Sangh (PRANYUS), dedicated to keeping the Narmada River and its surroundings clean and pollution-free.",
      "What began in 2012–13 as a small weekend cleaning effort by young volunteers at Ram Ghat, Amarkantak, has evolved into a broader movement focused on pollution prevention, responsible waste management, environmental awareness, and community participation.",
      "Through awareness campaigns, digital media, posters, and community engagement, PRANYUS encourages people to take collective responsibility for protecting the Narmada.",
    ],
    objectives: [
      "Promote cleanliness of the Narmada River and its ghats.",
      "Prevent pollution and protect the river ecosystem.",
      "Encourage responsible waste disposal and environmentally conscious behaviour.",
      "Create awareness among local communities, pilgrims, and visitors.",
      "Strengthen community participation in river conservation.",
    ],
    impactIntro: "Narmada Swachhata has evolved from direct cleaning activities into a sustained environmental awareness initiative.",
    outcomes: [
      "Initiated community-led cleaning drives at Ram Ghat, Amarkantak.",
      "Expanded environmental awareness activities from Amarkantak to Dindori.",
      "Promoted pollution prevention through videos, posters, banners, and public campaigns.",
      "Encouraged responsible waste management among communities and visitors.",
      "Contributed to greater administrative responsibility for ghat cleanliness and maintenance.",
      "Today, the cleaning and maintenance of Amarkantak's ghats are undertaken by the municipal administration, reflecting a meaningful shift from voluntary action towards institutional responsibility.",
    ],
    storySection: {
      title: "Our Story: From a Few Volunteers to a Lasting Change",
      stories: [
        {
          label: "2012–13 to 6 February 2014",
          narrative: "In 2012–13, a group of IGNTU students began spending their weekends cleaning the Narmada ghats in Amarkantak with basic cleaning materials. Their efforts gradually expanded to major religious occasions, inspiring others to participate in keeping the river clean. On 6 February 2014, these collective efforts led to the establishment of PRANYUS.",
        },
        {
          label: "Shifting Towards Prevention & Ownership",
          narrative: "Over time, the organisation realised that cleaning alone could not ensure the river's long-term protection. Its focus gradually shifted towards preventing pollution, changing public behaviour, and encouraging communities to take responsibility for their surroundings. One of the most significant outcomes has been the transition of ghat cleaning and maintenance to the municipal administration. What began with a few young volunteers and a few brooms has grown into a movement for environmental awareness, community ownership, and sustainable change.",
        },
      ],
    },
    visionParagraphs: [
      "PRANYUS envisions a clean and pollution-free Narmada, where communities, visitors, and institutions work together to protect the river and its surroundings.",
      "Because protecting the Narmada is not just an activity; it is a shared responsibility.",
    ],
    featuredHeroImage: plantationHeroImage,
    featuredHeroMeta: {
      eyebrow: "Plantation Campaign",
      heading: "Growing a Greener Future",
      description: "Promoting environmental responsibility through plantation initiatives, sapling gifting, and community participation.",
    },
    galleryPhotos: plantationGalleryPhotos,
  },
  {
    slug: "forest-fire-awareness", category: "environment", title: "Forest Fire Prevention, Awareness & Quick Action", status: "published", sourcePages: [22, 23],
    shortDescription: "Community awareness and rapid response to forest-fire risks in the Maikal region.",
    overview: "Focused on forest-fringe villages during the dry season, the initiative combines community awareness, responsible forest-resource use, local knowledge, and timely response. A Quick Action Team responds to reported incidents in coordination with communities and the Forest Department.",
    objectives: ["Prevent forest fires through awareness and environmental education.", "Promote forest, wildlife, and biodiversity conservation.", "Identify local risks through traditional knowledge and community participation.", "Strengthen rapid reporting and coordination with the Forest Department."],
    activities: ["School sessions and community discussions.", "Collaboration with local knowledge holders to identify fire risks.", "Quick Action Team response to reported incidents."],
    outcomes: ["The source reports a considerable decline in forest-fire incidents in south-eastern Amarkantak over the past two years, without giving a count or measurement period."],
    featuredHeroImage: forestFireHeroImage,
    featuredHeroMeta: {
      eyebrow: "Forest Conservation",
      heading: "Protecting Our Forests, Preventing Fire",
      description: "Community awareness, local knowledge, and coordination with the Forest Department to prevent forest fires in the Maikal region.",
    },
    galleryPhotos: forestFireGalleryPhotos,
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
    slug: "sustainable-agriculture", category: "livelihood", title: "Sustainable Agriculture", status: "published", sourcePages: [24, 25],
    shortDescription: "Promoting affordable, chemical-free farming, vermicompost production, and alternative farm-based livelihoods for tribal and small farmers.",
    overview: "PRANYUS promotes sustainable, affordable, and chemical-free farming practices among tribal and rural communities to protect soil health, reduce agricultural debt, and strengthen farm-based livelihoods.",
    overviewParagraphs: [
      "Tribal communities have traditionally been agriculture-based, with livestock such as cows, bullocks, buffaloes, and goats playing a vital role in rural livelihoods. However, increasing reliance on costly chemical fertilizers has placed heavy financial burdens on small and tribal farmers while raising concerns about soil health, food safety, and growing agricultural debt.",
      "To address these challenges, PRANYUS promotes sustainable, affordable, and chemical-free farming practices that make productive use of locally available resources. By training farmers in vermicompost production—converting cow dung and organic household waste into nutrient-rich organic manure—the initiative helps restore soil fertility and reduce dependence on expensive chemical inputs.",
      "Alongside organic soil management, PRANYUS complements traditional farming through practical training in alternative, low-land-footprint farm enterprises such as Maikal Organic Mushroom cultivation (established as an 800-bed production unit in Village Bijauri near Amarkantak and appreciated by the Ministry of Tribal Affairs, Government of India), enabling small farmers and landless families to diversify their income."
    ],
    objectives: [
      "Promote affordable, chemical-free, and sustainable agricultural practices among tribal and small farmers.",
      "Reduce farmer dependence on costly chemical fertilizers and mitigate agricultural debt.",
      "Improve long-term soil health, fertility, and food quality through organic manure.",
      "Enable productive utilization of locally available livestock and organic household waste.",
      "Strengthen livelihood resilience by introducing complementary farm-based income opportunities for small farmers and landless families."
    ],
    activities: [
      "Training tribal and rural farmers in vermicompost production using locally available cow dung and organic waste.",
      "Demonstrating the benefits of organic manure for soil health, crop quality, and reduced input costs.",
      "Supporting farmers in generating supplementary income through the sale of surplus vermicompost.",
      "Providing practical cultivation training to small farmers, landless families, and aspiring agri-entrepreneurs through Maikal Organic Mushroom in Village Bijauri near Amarkantak."
    ],
    outcomes: [
      "Lowered cultivation input costs by replacing expensive chemical fertilizers with locally produced organic manure.",
      "Improved soil fertility and safer, chemical-free food production for rural households.",
      "Created additional income streams for farmers through surplus vermicompost sales and mushroom cultivation.",
      "Demonstrated viable, community-led sustainable livelihood models recognized by the Ministry of Tribal Affairs, Government of India."
    ],
    visionParagraphs: [
      "PRANYUS envisions self-reliant rural and tribal farming communities where ecological stewardship and economic stability go hand in hand—free from the burden of costly chemical inputs and agricultural debt."
    ]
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
