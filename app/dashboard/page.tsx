export default function DashboardPage() {
  return (
    <main className="min-h-[100svh]">
      <section className="mx-auto w-full max-w-5xl px-6 py-16">
        <div className="text-[11px] tracking-[0.26em] text-white/40">AEON</div>
        <h1 className="mt-4 text-3xl md:text-5xl font-semibold tracking-[-0.04em] text-white/90">Dashboard</h1>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
            <div className="text-[11px] tracking-[0.22em] text-white/45">VISUALIZER</div>
            <div className="mt-3 text-sm text-white/60">placeholder</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
            <div className="text-[11px] tracking-[0.22em] text-white/45">GENERATOR</div>
            <div className="mt-3 text-sm text-white/60">placeholder</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
            <div className="text-[11px] tracking-[0.22em] text-white/45">SIMULATION</div>
            <div className="mt-3 text-sm text-white/60">placeholder</div>
          </div>
        </div>
      </section>
    </main>
  );
}
