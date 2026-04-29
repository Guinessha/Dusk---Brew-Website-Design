'use client';

import { motion } from 'motion/react';
import { Coffee, Star, Gift } from 'lucide-react';

const steps = [
  {
    icon: Coffee,
    title: 'Visit & Order',
    desc: 'Grab your favorite drink or pastry.',
  },
  {
    icon: Star,
    title: 'Earn Points',
    desc: 'Get 1 point for every $1 you spend.',
  },
  {
    icon: Gift,
    title: 'Redeem Rewards',
    desc: 'Use points for free drinks and exclusive merch.',
  },
];

export function Loyalty() {
  return (
    <section id="loyalty" className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-white/50 p-8 md:p-16 flex flex-col items-center gap-12 rounded-2xl border border-black/5 text-center">
        <div className="max-w-2xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[40px] md:text-[56px] font-serif leading-[1.1] mb-6 text-[#1A1A1A]"
          >
            Join <span className="italic text-[#8C7B6A]">Dusk Points</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[13px] opacity-80 mb-10 max-w-md mx-auto"
          >
            Our way of saying thank you to our regulars. Join the program to start earning points today.
          </motion.p>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            href="#"
            className="inline-block px-6 py-3 bg-[#1A1A1A] text-[#F5F0E8] uppercase font-bold tracking-widest text-xs hover:bg-[#333] transition-colors"
          >
            Join the program
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl pt-8 border-t border-black/5">
          {steps.map((step, idx) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="text-[32px] md:text-[40px] font-serif mb-2 text-[#1A1A1A]">
                0{idx + 1}
              </div>
              <h3 className="text-[10px] uppercase font-bold tracking-tighter opacity-60 text-[#1A1A1A]">{step.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
