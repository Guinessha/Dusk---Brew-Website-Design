'use client';

import { useState } from 'react';
import { motion } from 'motion/react';

export function Reservations() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate network request
    setTimeout(() => {
      setStatus('success');
    }, 1000);
  };

  return (
    <section id="reservations" className="py-24">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-[56px] font-serif leading-[1.1] text-[#1A1A1A] mb-4">Reserve a Table</h2>
          <p className="text-[11px] opacity-60 uppercase font-bold tracking-widest text-[#2C2C2C]">
            Reservations are for groups of 2 or more
          </p>
        </motion.div>

        {status === 'success' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-12 text-center rounded-2xl border border-black/5 shadow-sm"
          >
            <h3 className="text-2xl font-serif text-[#1A1A1A] mb-2">Request Received</h3>
            <p className="text-[#2C2C2C]/70 text-[13px]">
              We&apos;ve received your reservation request and will confirm shortly.
            </p>
            <button
              onClick={() => setStatus('idle')}
              className="mt-6 text-[11px] uppercase tracking-widest font-bold text-[#1A1A1A] border-b border-[#1A1A1A] pb-1 hover:text-[#D2B48C] transition-colors"
            >
              Make another reservation
            </button>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-6 bg-white p-8 md:p-12 rounded-2xl border border-black/5 shadow-sm relative"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-[9px] uppercase opacity-50 font-bold mb-2 text-[#1A1A1A]">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full bg-transparent border-b border-black/10 py-2 text-xs focus:outline-none focus:border-[#1A1A1A] transition-colors rounded-none text-[#1A1A1A]"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-[9px] uppercase opacity-50 font-bold mb-2 text-[#1A1A1A]">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full bg-transparent border-b border-black/10 py-2 text-xs focus:outline-none focus:border-[#1A1A1A] transition-colors rounded-none text-[#1A1A1A]"
                />
              </div>
              <div>
                <label htmlFor="date" className="block text-[9px] uppercase opacity-50 font-bold mb-2 text-[#1A1A1A]">
                  Date
                </label>
                <input
                  type="date"
                  id="date"
                  required
                  className="w-full bg-transparent border-b border-black/10 py-2 text-xs focus:outline-none focus:border-[#1A1A1A] transition-colors rounded-none text-[#1A1A1A]"
                />
              </div>
              <div>
                <label htmlFor="time" className="block text-[9px] uppercase opacity-50 font-bold mb-2 text-[#1A1A1A]">
                  Time
                </label>
                <select
                  id="time"
                  required
                  className="w-full bg-transparent border-b border-black/10 py-2 text-xs focus:outline-none focus:border-[#1A1A1A] transition-colors appearance-none rounded-none text-[#1A1A1A]"
                >
                  <option value="">Select a time</option>
                  <option value="08:00">8:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="14:00">2:00 PM</option>
                  <option value="16:00">4:00 PM</option>
                  <option value="18:00">6:00 PM</option>
                  <option value="20:00">8:00 PM</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label htmlFor="party" className="block text-[9px] uppercase opacity-50 font-bold mb-2 text-[#1A1A1A]">
                  Party Size
                </label>
                <select
                  id="party"
                  required
                  className="w-full bg-transparent border-b border-black/10 py-2 text-xs focus:outline-none focus:border-[#1A1A1A] transition-colors appearance-none rounded-none text-[#1A1A1A]"
                >
                  <option value="">Select party size</option>
                  <option value="2">2 People</option>
                  <option value="3">3 People</option>
                  <option value="4">4 People</option>
                  <option value="5">5 People</option>
                  <option value="6+">6+ People</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label htmlFor="requests" className="block text-[9px] uppercase opacity-50 font-bold mb-2 text-[#1A1A1A]">
                  Special Requests (Optional)
                </label>
                <textarea
                  id="requests"
                  rows={3}
                  className="w-full bg-transparent border-b border-black/10 py-2 text-xs focus:outline-none focus:border-[#1A1A1A] transition-colors resize-none rounded-none text-[#1A1A1A]"
                ></textarea>
              </div>
            </div>
            <div className="pt-6 text-center">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="px-6 py-3 bg-[#1A1A1A] text-[#F5F0E8] uppercase tracking-widest text-xs font-bold hover:bg-[#333] transition-colors disabled:opacity-50"
              >
                {status === 'submitting' ? 'Submitting...' : 'Request Reservation'}
              </button>
              <p className="text-[10px] italic mt-6 opacity-60 text-center text-[#1A1A1A]">Walk-ins always welcome</p>
            </div>
          </motion.form>
        )}
      </div>
    </section>
  );
}
