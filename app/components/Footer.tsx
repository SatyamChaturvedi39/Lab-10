export default function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-800 border-t dark:border-slate-700 mt-8">
      <div className="max-w-4xl mx-auto px-4 py-6 text-sm text-slate-600 dark:text-slate-300 flex items-center justify-between">
        <div>© Digvijay Express 2025</div>
        <div><a className="hover:text-brand-700" href="/contact">Privacy · Terms</a></div>
      </div>
    </footer>
  );
}