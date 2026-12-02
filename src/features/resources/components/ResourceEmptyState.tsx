export function ResourceEmptyState({ title, message }: { title: string; message: string }) {
  return <div role="status" className="rounded-2xl border border-dashed border-border bg-pale-blue p-6 sm:p-8"><h2 className="text-lg font-bold text-navy">{title}</h2><p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">{message}</p></div>;
}
