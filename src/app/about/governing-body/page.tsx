import { Container, Section } from "@/components/ui";
import { AboutPageFrame } from "@/features/about/components/AboutLayout";
import { governingMembers } from "@/features/about/data/about-data";

export const metadata = { title: "Governing Body | About PRANYUS", description: "Members and documented roles of the PRANYUS governing body." };

export default function GoverningBodyPage() {
  return <AboutPageFrame title="Governing Body" intro="The names, roles, qualifications, occupations, and development-sector experience below are transcribed from the organizational source document.">
    <Section><Container><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{governingMembers.map((member) => <article key={member.name} className="flex flex-col rounded-2xl border border-border bg-pale-blue p-5 sm:p-6"><h2 className="text-lg font-bold text-navy">{member.name}</h2><p className="mt-1 font-semibold text-dark-blue">{member.role}</p><dl className="mt-5 space-y-3 text-sm"><div><dt className="font-semibold text-navy">Education</dt><dd className="mt-0.5 text-muted-foreground">{member.qualification}</dd></div><div><dt className="font-semibold text-navy">Occupation</dt><dd className="mt-0.5 text-muted-foreground">{member.occupation}</dd></div><div><dt className="font-semibold text-navy">Development-sector experience</dt><dd className="mt-0.5 text-muted-foreground">{member.experience}</dd></div></dl></article>)}</div><p className="mt-6 text-sm leading-relaxed text-muted-foreground">No member photographs were present in the project assets. The source document spells several role labels inconsistently; titles are normalized here for readability without changing the listed positions.</p></Container></Section>
  </AboutPageFrame>;
}
