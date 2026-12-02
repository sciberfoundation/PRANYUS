import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui";
import { InvolvementHero } from "./InvolvementHero";
import { OpportunityCards } from "./OpportunityCards";
import { OfficialSocialLinks } from "./OfficialSocialLinks";
import { WorkAreas } from "./WorkAreas";

export function GetInvolvedLandingPage() {
  return <><InvolvementHero title="Get Involved" intro="PRANYUS works with communities and partners across Health, Education, Environment, and Livelihood. Explore ways to express interest in contributing or collaborating." />
    <main>
      <Section id="opportunities"><Container><SectionHeading eyebrow="Ways to take part" title="Explore participation options" description="These pages explain possible ways to connect with PRANYUS. They do not announce open vacancies, funding calls, or confirmed partnership opportunities." /><OpportunityCards /></Container></Section>
      <Section background="subtle"><Container><SectionHeading eyebrow="Why participation matters" title="Community work is built together" description="PRANYUS’s source materials describe work grounded in community participation and collaboration with local people and institutions. Contributions of time, knowledge, and organizational support can help strengthen this work; specific openings and arrangements require confirmation by PRANYUS." /></Container></Section>
      <Section><Container><SectionHeading eyebrow="Our work" title="Four documented areas" description="Explore the initiatives that shape PRANYUS’s community work." /><WorkAreas /></Container></Section>
      <Section background="brand"><Container className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="text-2xl font-bold text-white">Have a question about taking part?</h2><p className="mt-2 max-w-2xl text-ice-blue/90">Use an official PRANYUS profile to make contact. A verified public phone number and email address have not been provided.</p></div><Link href="#official-profiles" className="inline-flex min-h-11 w-fit items-center gap-2 rounded-lg bg-primary border border-light-blue/50 px-5 py-3 font-bold text-white hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Official profiles <ArrowRight size={17} aria-hidden="true" /></Link></Container></Section>
      <Section spacing="compact" id="official-profiles"><Container><h2 className="text-xl font-bold text-navy">Official PRANYUS profiles</h2><div className="mt-2"><OfficialSocialLinks /></div></Container></Section>
    </main></>;
}
