import { Instagram, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-black/5 pt-16 pb-8 bg-[#F5F0E8] px-6 lg:px-8 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
        <div>
          <h2 className="text-3xl font-serif text-[#1A1A1A] mb-4 font-bold">Dusk & Brew</h2>
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8C7B6A] mt-1">
            Brooklyn, New York
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-12 md:gap-24">
          <div>
            <h3 className="text-[9px] uppercase tracking-widest font-bold opacity-50 mb-4 text-[#1A1A1A]">Visit Us</h3>
            <p className="text-[#2C2C2C] text-[11px] font-bold mb-2">142 Nostrand Ave</p>
            <p className="text-[#2C2C2C] text-[11px] font-bold mb-6">Brooklyn, NY 11216</p>
            
            <h3 className="text-[9px] uppercase tracking-widest font-bold opacity-50 mb-4 text-[#1A1A1A]">Hours</h3>
            <p className="text-[#2C2C2C] text-[11px] font-bold mb-1"><span className="inline-block w-20 opacity-70">Mon - Fri:</span> 6AM — 12AM</p>
            <p className="text-[#2C2C2C] text-[11px] font-bold"><span className="inline-block w-20 opacity-70">Sat - Sun:</span> 7AM — 1AM</p>
          </div>
          
          <div>
            <h3 className="text-[9px] uppercase tracking-widest font-bold opacity-50 mb-4 text-[#1A1A1A]">Contact</h3>
            <p className="text-[#2C2C2C] text-[11px] font-bold mb-2 hover:text-[#D2B48C] transition-colors"><a href="mailto:hello@duskandbrew.com">hello@duskandbrew.com</a></p>
            <p className="text-[#2C2C2C] text-[11px] font-bold mb-6">(718) 555-0192</p>

            <h3 className="text-[9px] uppercase tracking-widest font-bold opacity-50 mb-4 text-[#1A1A1A]">Social</h3>
            <div className="flex gap-4">
              <a href="#" className="text-[#2C2C2C] hover:text-[#D2B48C] transition-colors">
                <span className="sr-only">Instagram</span>
                <Instagram size={16} />
              </a>
              <a href="#" className="text-[#2C2C2C] hover:text-[#D2B48C] transition-colors">
                <span className="sr-only">Twitter / X</span>
                <Twitter size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center pt-6 border-t border-black/5 opacity-50 text-[10px] uppercase font-bold tracking-tighter">
        <p className="mb-4 sm:mb-0">
          © {new Date().getFullYear()} Dusk & Brew.
        </p>
        <p>
          Walk-ins always welcome
        </p>
      </div>
    </footer>
  );
}
