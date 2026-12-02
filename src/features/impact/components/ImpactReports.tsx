import { Container, Section, SectionHeading } from "@/components/ui";
import { impactDocuments } from "../data/impact-reports";

const categories = ["Annual Report", "Project Report", "Impact Assessment", "Program Report", "Research & Publication"] as const;

export function ImpactReports({ compact = false }: { compact?: boolean }) {
  const docs = impactDocuments.filter((document) => document.verificationStatus === "verified");
  if (compact && !docs.length) return null;
  return (
    <Section id="impact-reports">
      <Container>
        <SectionHeading eyebrow="Evidence and documents" title="Impact reports" description="Only documents with a verified, working file link are listed here." />
        {docs.length ? <div className="grid gap-5 sm:grid-cols-2">{categories.map((category) => {
          const entries = docs.filter((doc) => doc.category === category);
          if (!entries.length) return null;
          return <section key={category}><h3 className="mb-3 text-lg font-bold text-navy">{category}</h3><ul className="space-y-3">{entries.map((doc) => <li key={doc.id} className="rounded-xl border border-border bg-pale-blue p-4"><a href={doc.href} className="font-bold text-dark-blue underline-offset-4 hover:underline">{doc.title}</a>{doc.description && <p className="mt-2 text-sm text-muted-foreground">{doc.description}</p>}{doc.publicationDate && <p className="mt-2 text-xs text-muted-foreground">{doc.publicationDate}</p>}</li>)}</ul></section>;
        })}</div> : <p className="rounded-xl border border-border bg-pale-blue p-6 leading-relaxed text-muted-foreground">No annual reports, project reports, or impact assessments are available in the repository yet. The figures and case story on this site cite the corresponding pages in Website Main.pdf.</p>}
      </Container>
    </Section>
  );
}
