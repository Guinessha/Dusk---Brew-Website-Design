import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Menu } from '@/components/Menu';
import { Reservations } from '@/components/Reservations';
import { Gallery } from '@/components/Gallery';
import { Events } from '@/components/Events';
import { Loyalty } from '@/components/Loyalty';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F0E8] overflow-x-hidden selection:bg-[#1a1a1a] selection:text-[#F5F0E8]">
      <Navbar />
      <Hero />
      <Menu />
      <Reservations />
      <Gallery />
      <Events />
      <Loyalty />
      <Footer />
    </main>
  );
}
