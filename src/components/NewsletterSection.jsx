import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const NewsletterSection = () => {
  return (
    <section className="py-28 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.33, 1, 0.68, 1] }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl border border-gray-100 bg-white"
        >
          <div className="absolute inset-0">
            <div className="absolute -top-32 -right-32 w-[420px] h-[420px] rounded-full bg-accent/15 blur-3xl" />
            <div className="absolute -bottom-40 -left-32 w-[520px] h-[520px] rounded-full bg-primary/10 blur-3xl" />
          </div>

          <div className="relative p-8 md:p-14 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-gray-100 bg-surface-soft px-4 py-2">
                <Sparkles size={16} className="text-accent" />
                <span className="text-[10px] font-black uppercase tracking-[0.35em] text-primary">
                  Festive Drops & Offers
                </span>
              </div>

              <h3 className="font-modern text-4xl md:text-5xl font-bold tracking-tighter text-gray-900 leading-[0.95]">
                Get early access to new arrivals and limited editions.
              </h3>
              <p className="text-gray-600 leading-relaxed max-w-xl">
                Subscribe for curated collections, restock alerts, and exclusive discounts — no spam.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                <div className="relative flex-1">
                  <Mail size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full rounded-full border border-gray-200 bg-white py-4 pl-12 pr-5 text-sm font-semibold text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent/40"
                  />
                </div>
                <button className="rounded-full bg-primary text-white px-7 py-4 text-sm font-black uppercase tracking-widest hover:bg-accent transition-colors flex items-center justify-center gap-3">
                  Subscribe <ArrowRight size={16} />
                </button>
              </div>

              <p className="text-[11px] text-gray-500">
                By subscribing, you agree to receive emails from Zest Enterprise.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-surface-soft p-8 md:p-10">
              <div className="space-y-6">
                <p className="text-[10px] font-black uppercase tracking-[0.45em] text-gray-500">
                  Quick Links
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: 'Shop All', to: '/shop' },
                    { label: 'Bestsellers', to: '/shop?filter=bestseller' },
                    { label: 'Backdrops', to: '/shop?category=Backdrops%20%26%20Wall%20Decor' },
                    { label: 'Return Gifts', to: '/shop?category=Return%20Gifts' }
                  ].map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      className="group rounded-2xl bg-white border border-gray-100 px-5 py-4 flex items-center justify-between hover:border-accent/40 transition-colors"
                    >
                      <span className="text-[12px] font-black uppercase tracking-[0.25em] text-primary group-hover:text-accent transition-colors">
                        {item.label}
                      </span>
                      <ArrowRight size={16} className="text-gray-400 group-hover:text-accent transition-colors" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;

