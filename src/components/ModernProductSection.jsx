import React from 'react';
import { motion } from 'framer-motion';
import ModernProductCard from './ModernProductCard';

const ModernProductSection = ({ title, subtitle, products }) => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="font-modern text-xs font-bold uppercase tracking-[0.4em] text-primary mb-6"
            >
              {subtitle}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="font-modern text-5xl md:text-7xl font-bold tracking-tighter text-gray-900 leading-[0.9]"
            >
              {title}
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-col items-end"
          >
            <p className="text-gray-400 text-right text-sm max-w-[200px] font-medium leading-relaxed">
              Curated selection for the modern celebratory space.
            </p>
          </motion.div>
        </div>

        <div className="modern-grid">
          {products.map((product, index) => (
            <ModernProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ModernProductSection;
