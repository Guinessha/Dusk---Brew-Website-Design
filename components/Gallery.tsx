'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

const images = [
  { src: 'https://picsum.photos/seed/coffee1/600/800', alt: 'Latte art close up' },
  { src: 'https://picsum.photos/seed/coffee2/800/600', alt: 'Interior seating area' },
  { src: 'https://picsum.photos/seed/coffee3/600/600', alt: 'Pour over process' },
  { src: 'https://picsum.photos/seed/coffee4/800/800', alt: 'Fresh pastries' },
  { src: 'https://picsum.photos/seed/coffee5/600/800', alt: 'Storefront facade' },
  { src: 'https://picsum.photos/seed/coffee6/800/600', alt: 'Coffee beans' },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-[56px] font-serif leading-[1.1] text-[#1A1A1A] mb-4">Atmosphere</h2>
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {images.map((img, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="break-inside-avoid relative overflow-hidden group"
          >
            <div className="relative w-full rounded-2xl overflow-hidden" style={{ paddingBottom: idx % 2 === 0 ? '133%' : '75%' }}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-end p-6">
              <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm tracking-wide">
                {img.alt}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
