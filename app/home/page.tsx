import Hero from "../components/Hero";

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="mt-6 grid gap-6">
        <h2 className="text-xl font-semibold">Why Digvijay Express?</h2>
        <p className="text-slate-700 dark:text-slate-300">
          We specialise in multimodal logistics — cost-efficient rail for bulk cargo and fast air corridors for urgent parcels.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <article className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow">
            <h3 className="font-semibold">Real-time Tracking</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">Track consignments with GPS & ETA alerts.</p>
          </article>

          <article className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow">
            <h3 className="font-semibold">Insurance & Claims</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">Cover for high-value consignments — fast claims process.</p>
          </article>
        </div>
      </section>
    </>
  );
}