"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    let rafId: number | null = null;
    rafId = window.requestAnimationFrame(() => {
      try {
        const stored = localStorage.getItem("theme") as "light" | "dark" | null;
        if (stored === "light" || stored === "dark") {
          setTheme(stored);
          document.documentElement.classList.toggle("dark", stored === "dark");
        } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
          setTheme("dark");
          document.documentElement.classList.add("dark");
        } else {
          setTheme("light");
          document.documentElement.classList.remove("dark");
        }
      } catch (e) {
      }
      setMounted(true);
    });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    try { localStorage.setItem("theme", theme); } catch (e) {}
  }, [theme, mounted]);

  function toggleTheme() {
    setTheme(prev => (prev === "dark" ? "light" : "dark"));
  }

  return (
    <header className="bg-white dark:bg-slate-800 border-b dark:border-slate-700">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-brand-500 text-white rounded-full w-9 h-9 flex items-center justify-center font-bold">DE</div>
          <div>
            <div className="font-semibold">Digvijay Express</div>
            <div className="text-xs text-slate-500 dark:text-slate-300">Rail & Air Cargo Logistics</div>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/home" className="text-slate-700 dark:text-slate-200 hover:text-brand-700">Home</Link>
          <Link href="/services" className="text-slate-700 dark:text-slate-200 hover:text-brand-700">Services</Link>
          <Link href="/contact" className="text-slate-700 dark:text-slate-200 hover:text-brand-700">Contact</Link>

          {mounted ? (
            <button onClick={toggleTheme} aria-label="Toggle theme" className="ml-4 border px-3 py-1 rounded text-sm">
              {theme === "dark" ? "Light" : "Dark"}
            </button>
          ) : (
            <button aria-hidden className="ml-4 border px-3 py-1 rounded text-sm invisible">Light</button>
          )}
        </nav>

        <div className="md:hidden flex items-center gap-2">
          <button onClick={() => setOpen(v => !v)} aria-label="Open menu" className="p-2 rounded border">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-slate-700 dark:text-slate-200">
              <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"></path>
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden px-4 pb-4 border-t bg-white dark:bg-slate-800 dark:border-slate-700">
          <div className="flex flex-col gap-3">
            <Link href="/home" onClick={() => setOpen(false)}>Home</Link>
            <Link href="/services" onClick={() => setOpen(false)}>Services</Link>
            <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
            <div className="pt-2">
              {mounted ? (
                <button onClick={() => { toggleTheme(); setOpen(false); }} className="w-full text-left border px-3 py-2 rounded">Toggle Theme</button>
              ) : (
                <button className="w-full text-left border px-3 py-2 rounded invisible">Toggle Theme</button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}