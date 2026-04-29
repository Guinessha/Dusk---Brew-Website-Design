'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=1920&q=80"
          alt="Coffee shop interior"
          fill
          className="object-cover opacity-50"
          referrerPolicy="no-referrer"
          priority
        />
        <div className="absolute inset-0 bg-[#F5F0E8]/80 mix-blend-multiply" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-16">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-[40px] md:text-[56px] lg:text-[72px] font-serif leading-[1.1] text-[#1A1A1A] mb-6 font-bold"
        >
          Dusk & Brew
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="text-[32px] md:text-[48px] font-serif leading-[1.1] text-[#1A1A1A] mb-10 max-w-4xl mx-auto"
        >
          Brooklyn&apos;s favorite corner, from <span className="italic text-[#D2B48C]">first light</span> to last call.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#menu"
            className="w-full sm:w-auto px-6 py-3 bg-[#1A1A1A] text-[#F5F0E8] uppercase tracking-widest text-xs font-bold hover:bg-[#333] transition-colors flex items-center justify-center"
          >
            See our menu
          </a>
          <a
            href="#reservations"
            className="w-full sm:w-auto px-6 py-3 border border-[#1A1A1A] text-[#1A1A1A] uppercase tracking-widest text-xs font-bold hover:bg-[#1a1a1a] hover:text-[#F5F0E8] transition-colors flex items-center justify-center"
          >
            Reserve a table
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-[#1a1a1a]/60">Scroll down</span>
        <ArrowRight size={16} className="text-[#1a1a1a]/60 rotate-90" />
      </motion.div>
    </section>
  );
}
