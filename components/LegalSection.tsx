export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl tracking-tightish text-paper">
        {title}
      </h2>
      <div className="mt-4 max-w-[65ch] space-y-4 leading-[1.75] text-paper-muted">
        {children}
      </div>
    </section>
  );
}
