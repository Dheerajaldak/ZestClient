import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = [
  { id: 1, name: 'Backdrops & Wall Decor', image: 'https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg?auto=compress&cs=tinysrgb&w=1600', count: 'Backdrop Panels, Cutouts' },
  { id: 2, name: 'Pooja Articles', image: 'https://images.pexels.com/photos/6185341/pexels-photo-6185341.jpeg?auto=compress&cs=tinysrgb&w=1600', count: 'Thali, Diyas, Idols' },
  { id: 3, name: 'Brass Collection', image: 'https://images.pexels.com/photos/6633973/pexels-photo-6633973.jpeg?auto=compress&cs=tinysrgb&w=1600', count: 'Urli, Lamps, Bells' },
  { id: 4, name: 'Return Gifts', image: 'https://images.pexels.com/photos/14541258/pexels-photo-14541258.jpeg?auto=compress&cs=tinysrgb&w=1600', count: 'Bags, Boxes, Sets' }
];

const CategoryGrid = () => {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-12 gap-6">
          <div className="space-y-4">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-sm font-semibold text-gray-500"
            >
              Shop by category
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 leading-tight"
            >
              Find what you need for your next event
            </motion.h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-gray-200 bg-white hover:bg-surface-soft transition text-sm font-semibold text-gray-900 w-full md:w-auto"
          >
            View all products <ArrowRight size={16} className="text-gray-500" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.33, 1, 0.68, 1] }}
              viewport={{ once: true }}
              className="group"
            >
              <Link
                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                className="block rounded-2xl overflow-hidden border border-gray-100 bg-white hover:shadow-sm transition"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white/90 text-sm font-semibold">{cat.count}</p>
                    <h3 className="font-display text-xl font-extrabold tracking-tight text-white">
                      {cat.name}
                    </h3>
                  </div>
                </div>
                <div className="p-5 flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-800">Shop now</span>
                  <div className="w-10 h-10 rounded-xl bg-surface-soft border border-gray-100 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition">
                    <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
