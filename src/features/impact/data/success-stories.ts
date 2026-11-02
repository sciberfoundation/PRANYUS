import type { SuccessStory } from "../types/impact";

export const successStories: SuccessStory[] = [
  {
    id: "narmada-swacchata-community-action",
    slug: "narmada-swacchata-community-action",
    title: "From a Few Volunteers to a Lasting Change",
    summary: "A community case about weekend cleanups at Ram Ghat that grew into wider Narmada awareness work and a reported municipal role in ghat maintenance.",
    category: "environment",
    relatedProgram: { title: "Narmada Swachhata", href: "/projects/environment/narmada-swacchata" },
    publicationStatus: "published",
    publicationVerification: "verified",
    publicationConsentStatus: "not-required",
    source: "Website Main.pdf, pp. 19–20",
    background: "The source dates the beginning of the effort to 2012–13, when a small group of IGNTU students began weekend cleaning work at Ram Ghat in Amarkantak.",
    challenge: "The source says the work later shifted from cleaning alone toward pollution prevention, awareness, and community responsibility because removing waste by itself was not a long-term solution.",
    intervention: "The volunteers returned on weekends and major occasions, cleaned the riverfront, and encouraged people not to pollute the river. PRANYUS was formally established on 6 February 2014 and continued cleanliness and awareness work.",
    activities: ["Weekend ghat cleanups using basic cleaning materials.", "Public awareness and pollution-prevention work.", "Encouraging responsible waste management and shared care for the river."],
    outcome: "The source reports that Amarkantak municipal administration was undertaking and managing ghat cleaning and maintenance at the time the document was written. PRANYUS presents this as an outcome of its long-term community effort; the source does not date the handoff or confirm the current arrangement.",
    images: [],
  },
];

export function getPublishedSuccessStories() {
  return successStories.filter((story) => story.publicationStatus === "published" && story.publicationVerification === "verified" && story.publicationConsentStatus !== "needs-review");
}

export function getSuccessStory(slug: string) {
  return getPublishedSuccessStories().find((story) => story.slug === slug);
}
