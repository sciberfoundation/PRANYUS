import Link from "next/link";
import { Container, Section } from "@/components/ui";

export function EventCTA() {
  return (
    <Section background="brand">
      <Container className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-white/75">Take part</p>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Explore how young people participate</h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-white/80">A separate event registration or volunteer application is not available on this site.</p>
        </div>
        <Link href="/#young-changemakers" className="inline-flex min-h-11 w-fit items-center rounded-lg bg-white px-5 py-3 font-bold text-primary hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">See youth participation <span aria-hidden="true" className="ml-2">→</span></Link>
      </Container>
    </Section>
  );
}
