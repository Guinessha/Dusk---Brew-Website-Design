'use client';

import { motion } from 'motion/react';

const menuCategories = [
  {
    title: 'Espresso Drinks',
    items: [
      { name: 'Espresso', desc: 'Single origin rotating daily', price: '$3.50' },
      { name: 'Cortado', desc: 'Equal parts espresso and steamed milk', price: '$4.25' },
      { name: 'Flat White', desc: 'Espresso with micro-foamed milk', price: '$4.75' },
      { name: 'Latte', desc: 'Espresso with steamed milk and a light layer of foam', price: '$5.00' },
    ],
  },
  {
    title: 'Pour Overs',
    items: [
      { name: 'Ethiopia Yirgacheffe', desc: 'Floral, citrus, light body', price: '$6.00' },
      { name: 'Colombia Supremo', desc: 'Chocolate, caramel, medium body', price: '$5.50' },
      { name: 'Guatemala Huehuetenango', desc: 'Apple, honey, balanced', price: '$5.75' },
    ],
  },
  {
    title: 'Teas',
    items: [
      { name: 'Matcha Latte', desc: 'Ceremonial grade matcha, steamed milk', price: '$5.50' },
      { name: 'Earl Grey Reserve', desc: 'Black tea, bergamot, cornflower', price: '$4.00' },
      { name: 'Chamomile Mint', desc: 'Herbal blend, caffeine-free', price: '$4.00' },
    ],
  },
  {
    title: 'Pastries & Light Bites',
    items: [
      { name: 'Almond Croissant', desc: 'Twice-baked, almond frangipane', price: '$4.75' },
      { name: 'Seasonal Scone', desc: 'Rotating fruit and herb combinations', price: '$4.25' },
      { name: 'Avocado Tartine', desc: 'Sourdough, radish, chili flakes, microgreens', price: '$9.50' },
      { name: 'Ricotta & Honey Toast', desc: 'Thick cut brioche, whipped ricotta, local honey', price: '$8.00' },
    ],
  },
];

export function Menu() {
  return (
    <section id="menu" className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-[56px] font-serif leading-[1.1] text-[#1A1A1A] mb-4">Our Offerings</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
        {menuCategories.map((category, catIdx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: catIdx * 0.1 }}
          >
            <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-[#1A1A1A] mb-6 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-black/20"></span> {category.title}
            </h3>
            <ul className="space-y-5">
              {category.items.map((item) => (
                <li key={item.name} className="flex justify-between items-baseline">
                  <div>
                    <p className="font-serif italic text-[#1A1A1A] text-lg">{item.name}</p>
                    <p className="text-[11px] opacity-60 text-[#2C2C2C] mt-1">{item.desc}</p>
                  </div>
                  <span className="text-sm text-[#1A1A1A]">{item.price}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
