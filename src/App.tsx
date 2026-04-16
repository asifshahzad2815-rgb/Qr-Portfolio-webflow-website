import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import GridSection from './components/GridSection';
import FAQSection from './components/FAQSection';

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-ink selection:bg-accent selection:text-white">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 auto-rows-auto">
          {/* Row 1: Hero */}
          <div className="md:col-span-1">
            <Hero isLeft />
          </div>
          <div className="md:col-span-1">
            <Hero isRight />
          </div>

          {/* Row 2: Marquee */}
          <div className="md:col-span-2">
            <Marquee />
          </div>

          {/* Row 3: Grid Sections */}
          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-4">
              <GridSection isGrade />
              <GridSection isAbout />
              <GridSection isService />
            </div>
            <div className="space-y-4">
              <GridSection isProcess />
              <GridSection isContact />
            </div>
          </div>

          {/* Row 4: FAQ Section (Move it to B/Bottom) */}
          <div className="md:col-span-2">
            <FAQSection />
          </div>
        </div>
      </main>

      <footer className="py-12 border-t border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-xl font-extrabold tracking-tighter text-gold">
              ASIF SHAHZAD
            </div>
            <div className="flex gap-8 text-[13px] font-medium text-muted uppercase tracking-wider">
              <a href="#" className="hover:text-gold transition-colors">Twitter</a>
              <a href="#" className="hover:text-gold transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-gold transition-colors">Dribbble</a>
            </div>
            <div className="text-[13px] text-muted">
              © 2024 Asif Shahzad. Professional Webflow Design.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
