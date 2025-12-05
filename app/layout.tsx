import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata = {
  title: "Digvijay Express — Cargo Logistics",
  description: "Rail & Air freight solutions"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 min-h-screen">
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-8">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}