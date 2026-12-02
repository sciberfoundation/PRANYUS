import Link from "next/link";
import { Container } from "@/components/ui";

export function InvolvementHero({ title, intro, nested = false }: { title: string; intro: string; nested?: boolean }) {
  return <section className="border-b-4 border-primary bg-section-alt py-12 sm:py-16 lg:py-20"><Container>
    <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground"><ol className="flex flex-wrap items-center gap-2"><li><Link href="/" className="hover:underline">Home</Link></li><li aria-hidden="true">/</li>{nested ? <><li><Link href="/get-involved" className="hover:underline">Get Involved</Link></li><li aria-hidden="true">/</li><li aria-current="page">{title}</li></> : <li aria-current="page">Get Involved</li>}</ol></nav>
    <p className="text-sm font-bold uppercase tracking-[0.16em] text-dark-blue">Pranam Narmada Yuva Sangh</p><h1 className="mt-3 max-w-4xl text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl">{title}</h1><p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
  </Container></section>;
}
