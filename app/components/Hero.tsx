export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white rounded-lg p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold">Digvijay Express — Fast, Reliable Freight</h1>
          <p className="mt-2 text-sm md:text-base">Multimodal cargo solutions across cities — rail for bulk, air for urgent parcels.</p>
          <div className="mt-4 flex gap-3 items-center">
            <a className="inline-block bg-white text-sky-600 px-4 py-2 rounded font-semibold" href="/contact">Get a Quote</a>
            <a className="inline-block text-white/90 underline" href="/services">See services</a>
          </div>
        </div>

        <div className="text-sm text-white/90">
          <div className="bg-white/10 rounded p-3 shadow-sm">
            <div className="font-semibold">Why choose us</div>
            <ul className="mt-2 space-y-1 text-xs">
              <li>Real-time tracking</li>
              <li>Insurance & claims</li>
              <li>Nationwide pickup</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
