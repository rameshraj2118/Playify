export function PageHeader({ eyebrow, title, children }) {
  return (
    <section className="pb-7 pt-5">
      <div className="text-sm font-semibold uppercase tracking-[0.2em] text-acid">{eyebrow}</div>
      <div className="mt-2 flex items-end justify-between gap-6">
        <h1 className="text-5xl font-black tracking-normal text-white">{title}</h1>
        {children}
      </div>
    </section>
  );
}
