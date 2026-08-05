type FilterSectionProps = {
  title: string;
  children: React.ReactNode;
};

export default function FilterSection({ title, children }: FilterSectionProps) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold tracking-wide text-white">
          {title}
        </h3>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
        {children}
      </div>
    </section>
  );
}
