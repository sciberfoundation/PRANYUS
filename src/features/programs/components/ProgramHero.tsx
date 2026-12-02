import Link from "next/link";
import type { Program, ProgramCategory } from "../types/program";

export function ProgramHero({ title, intro, category, label }: { title: string; intro: string; category?: ProgramCategory; label?: string }) {
  const color =
    category?.accent === "navy"
      ? "border-navy"
      : category?.accent === "dark"
        ? "border-dark-blue"
        : category?.accent === "sky"
          ? "border-sky"
          : "border-primary";
  return (
    <section className={`border-b-4 ${color} bg-section-alt py-12 sm:py-16 lg:py-20`}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2" href="/">Home</Link></li>
            <li aria-hidden="true">/</li>
            {category ? <>
              <li><Link className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2" href="/projects">Our Projects &amp; Programs</Link></li>
              <li aria-hidden="true">/</li>
              {label ? <>
                <li><Link className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2" href={`/projects/${category.slug}`}>{category.name}</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{label}</li>
              </> : <li aria-current="page">{category.name}</li>}
            </> : <li aria-current="page">{title}</li>}
          </ol>
        </nav>
        {category && <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-dark-blue">{category.kicker}</p>}
        <h1 className="max-w-4xl text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
      </div>
    </section>
  );
}

export function ProgramStatus({ program }: { program: Program }) {
  return program.status === "needs-review" ? (
    <p className="inline-flex rounded-full border border-sky bg-white px-3 py-1 text-xs font-bold text-navy">
      Program details need confirmation
    </p>
  ) : null;
}
