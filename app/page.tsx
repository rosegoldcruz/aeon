export default function Home() {
  return (
    <main className="min-h-[100svh]">
      <section className="mx-auto w-full max-w-5xl px-6 py-16">
        <div className="text-[11px] tracking-[0.26em] text-white/40">AEON</div>
        <h1 className="mt-4 text-4xl md:text-6xl font-semibold tracking-[-0.04em] text-white/90">OS</h1>
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
            <div className="text-[11px] tracking-[0.22em] text-white/45">STATUS</div>
            <div className="mt-3 text-sm text-white/60">boot sequence</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
            <div className="text-[11px] tracking-[0.22em] text-white/45">ROUTE</div>
            <div className="mt-3 text-sm text-white/60">/dashboard</div>
          </div>
        </div>
      </section>
    </main>
  );
}
