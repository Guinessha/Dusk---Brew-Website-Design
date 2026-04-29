'use client';

import { motion } from 'motion/react';
import { Calendar, ArrowRight } from 'lucide-react';

const events = [
  {
    title: 'Open Mic Night',
    date: 'Every Thursday, 8 PM',
    description: 'Local talent, poetry, and acoustic sets. Sign up starts at 7:30 PM.',
  },
  {
    title: 'Brew Basics Workshop',
    date: 'Saturday, Nov 12, 10 AM',
    description: 'Learn the fundamentals of pour-over coffee with our head roaster.',
  },
  {
    title: 'Sunday Jazz Sessions',
    date: 'Every Sunday, 1 PM - 4 PM',
    description: 'Live jazz quartet to accompany your lazy Sunday afternoon.',
  },
];

export function Events() {
  return (
    <section id="events" className="py-24">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-[56px] font-serif leading-[1.1] text-[#1A1A1A] mb-4">Community Events</h2>
            <p className="text-[11px] opacity-60 uppercase font-bold tracking-widest text-[#2C2C2C]">
              In the Shop
            </p>
          </div>
          <p className="text-[13px] text-[#2C2C2C]/80 max-w-sm">
            More than just a coffee shop. We are a gathering space for Brooklyn&apos;s creatives, neighbors, and night owls.
          </p>
        </div>

        <div className="space-y-8">
          {events.map((event, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#1a1a1a]/10 group"
            >
              <div className="flex-1">
                <p className="text-[10px] text-[#8C7B6A] font-bold uppercase tracking-tighter mb-1">
                  {event.date}
                </p>
                <h3 className="font-serif text-2xl text-[#1A1A1A] mb-1">{event.title}</h3>
                <p className="text-[11px] opacity-60 text-[#2C2C2C]">{event.description}</p>
              </div>
              <div className="shrink-0">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] hover:text-[#D2B48C] transition-colors"
                >
                  Learn more <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
