import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/ui";

export function ImpactCTA() {
  return (
    <Section background="brand">
      <Container>
        <p className="text-sm font-bold uppercase tracking-widest text-white/75">Continue exploring</p>
        <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Learn about the work behind these stories</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-white/80">Explore documented programmes, read the community story, or find the Events categories currently listed by PRANYUS.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {[["Explore programmes", "/projects"], ["Read success stories", "/impact/success-stories"], ["Explore events", "/events"], ["Support our work", "/#donate-now"]].map(([label, href]) => <Link key={href} href={href} className="inline-flex min-h-11 items-center rounded-lg bg-white px-4 py-3 font-bold text-primary hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{label}<ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" /></Link>)}
        </div>
      </Container>
    </Section>
  );
}
