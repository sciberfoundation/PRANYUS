import { Container, Section } from "@/components/ui";
import { AboutPageFrame } from "@/features/about/components/AboutLayout";
import { advisoryMembers } from "@/features/about/data/about-data";

export const metadata = { title: "Advisory Board | About PRANYUS", description: "Advisory board members and affiliations as documented by PRANYUS." };

export default function AdvisoryBoardPage() {
  return <AboutPageFrame title="Advisory Board" intro="The advisory board list below reflects the names, roles or affiliations, and locations provided in the PRANYUS source document.">
    <Section><Container><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{advisoryMembers.map((member) => <article key={member.name} className="rounded-2xl border border-border bg-pale-blue p-5 sm:p-6"><h2 className="text-lg font-bold text-navy">{member.name}</h2><p className="mt-2 leading-relaxed text-muted-foreground">{member.role}</p><p className="mt-4 border-t border-border pt-3 text-sm font-medium text-dark-blue">{member.location}</p></article>)}</div><p className="mt-6 text-sm leading-relaxed text-muted-foreground">The source gives limited details for some members, so no additional biographies or credentials have been added. Member photographs were not present in the available assets.</p></Container></Section>
  </AboutPageFrame>;
}
