import { ArrowRight, ClipboardCheck } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui";
import { participationDetails } from "../data/get-involved";
import type { ParticipationRoute } from "../types/get-involved";
import { InquiryForm } from "./InquiryForm";
import { InvolvementHero } from "./InvolvementHero";
import { WorkAreas } from "./WorkAreas";

export function ParticipationPage({ kind }: { kind: ParticipationRoute }) {
  const detail = participationDetails[kind];
  return <><InvolvementHero title={detail.title} intro={detail.intro} nested />
    <main>
      <Section><Container><div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]"><section><SectionHeading eyebrow="Possible contributions" title={kind === "volunteer" ? "Areas where volunteers may contribute" : kind === "internship" ? "Possible areas of interest" : "Potential collaboration areas"} description="These are areas reflected in PRANYUS’s documented activities, not a list of currently open placements or funded projects." /><ul className="grid gap-3 sm:grid-cols-2">{detail.points.map((point) => <li key={point} className="flex items-start gap-3 rounded-xl border border-border bg-pale-blue p-4"><span className="mt-0.5 text-primary"><ArrowRight size={18} aria-hidden="true" /></span><span className="font-medium text-foreground">{point}</span></li>)}</ul></section><section className="rounded-2xl bg-ice-blue border border-light-blue p-5 sm:p-7"><div className="flex items-start gap-3"><ClipboardCheck size={22} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" /><div><h2 className="text-xl font-bold text-navy">{kind === "volunteer" || kind === "internship" ? "Proposed inquiry process" : "About possible collaboration"}</h2><p className="mt-3 leading-relaxed text-muted-foreground">{detail.note}</p></div></div></section></div>
        {(kind === "partner" || kind === "csr") && <div className="mt-12"><SectionHeading eyebrow="PRANYUS programmes" title="Documented work areas" /><WorkAreas /></div>}
      </Container></Section>
      <Section background="subtle" id="inquiry"><Container size="narrow"><InquiryForm kind={kind} /></Container></Section>
    </main></>;
}
