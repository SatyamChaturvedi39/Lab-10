export default function ServicesPage() {
  const services = [
    { id: "rail", title: "Rail Freight", desc: "Scheduled corridors for heavy shipments." },
    { id: "air", title: "Air Cargo", desc: "Priority handling for urgent parcels." },
    { id: "door", title: "Door-to-door", desc: "Integrated pickup & delivery network." }
  ];

  return (
    <section>
      <h1 className="text-2xl font-bold">Our Services</h1>
      <p className="mt-2 text-slate-700 dark:text-slate-300">Choose a mode based on urgency and cost.</p>

      <div className="mt-6 space-y-4">
        {services.map(s => (
          <article key={s.id} className="bg-white dark:bg-slate-800 p-4 rounded shadow-sm">
            <h3 className="font-semibold text-lg">{s.title}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{s.desc}</p>
            <div className="mt-3">
              <a className="inline-block bg-brand-500 text-white px-3 py-1 rounded" href={`/services#${s.id}`}>Learn more</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}