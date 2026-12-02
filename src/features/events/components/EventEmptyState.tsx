export function EventEmptyState({ title, children }: { title: string; children: string }) {
  return (
    <div role="status" className="rounded-2xl border border-dashed border-border bg-pale-blue p-6 sm:p-8">
      <h3 className="text-lg font-bold text-navy">{title}</h3>
      <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}
