export default function Section({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="py-6 md:py-8">
      <div className="container max-w-5xl">
        {children}
      </div>
    </section>
  );
}
