import type { ProgramImpact } from "../types/impact";

export const programImpact: ProgramImpact[] = [
  {
    category: "health", title: "Health", status: "published", metricIds: ["pads-distributed", "women-girls-reached", "snake-rescues", "lives-rescued", "blood-units"],
    introduction: "Community health programmes cover menstrual health, sickle cell awareness, snakebite response, and blood donation.",
    outcomes: ["The source describes awareness, prevention, referral, and community support activities. The patient-support total in the blood donation section is omitted because two source figures conflict."],
    programSlugs: ["nirog-nari", "sickle-cell-awareness", "snake-bite-awareness", "blood-donation"], source: "Website Main.pdf, pp. 10–16",
  },
  {
    category: "education", title: "Education", status: "published", metricIds: ["education-beneficiaries"],
    introduction: "Share Education combines coaching, career counselling, and higher education guidance for rural and tribal students.",
    outcomes: ["The source reports a total of 4,986 beneficiaries across the combined Share Education Program. It does not assign this aggregate to each individual education initiative."],
    programSlugs: ["swami-vivekanand-coaching", "career-counselling", "mentorship"], source: "Website Main.pdf, pp. 16–18",
  },
  {
    category: "environment", title: "Environment", status: "published", metricIds: [],
    introduction: "Environmental work includes Narmada cleanliness and awareness, plantation activities, forest-fire awareness, and dialogue about the river and its ecology.",
    outcomes: ["The source describes municipal administration taking over ghat cleaning and maintenance at Amarkantak after community-led work. It also reports a decline in forest-fire incidents without counts or a defined measurement period."],
    programSlugs: ["narmada-swacchata", "plantation", "forest-fire-awareness", "narmada-samvaad"], source: "Website Main.pdf, pp. 19–24",
  },
  {
    category: "livelihood", title: "Livelihood", status: "published", metricIds: [],
    introduction: "Livelihood activities include mushroom cultivation, vermicompost training, sustainable farming practices, and support for Gond artists.",
    outcomes: ["The source describes trained farmers starting mushroom units, some farmers selling surplus vermicompost, and Gond artists expanding market access. It gives no attributable participant, production, or income totals."],
    programSlugs: ["sustainable-agriculture", "mushroom-farming", "vermicompost", "tribal-art-promotion"], source: "Website Main.pdf, pp. 24–25",
  },
];
