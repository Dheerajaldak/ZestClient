import React from 'react';
import { categories } from '../constants/products';

const Sidebar = ({ activeCategory, setActiveCategory, priceRange, setPriceRange }) => {
  return (
    <div className="space-y-10">
      <div>
        <h3 className="font-modern text-xs font-bold uppercase tracking-[0.3em] text-primary mb-6">Categories</h3>
        <div className="flex flex-col gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-left text-sm font-medium transition-colors hover:text-accent ${
                activeCategory === cat ? 'text-accent font-bold' : 'text-gray-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-modern text-xs font-bold uppercase tracking-[0.3em] text-primary mb-6">Price Range</h3>
        <div className="space-y-4">
          <input
            type="range"
            min="0"
            max="10000"
            step="500"
            value={priceRange}
            onChange={(e) => setPriceRange(parseInt(e.target.value))}
            className="w-full accent-accent"
          />
          <div className="flex justify-between text-xs font-bold text-gray-400">
            <span>₹0</span>
            <span>Under ₹{priceRange}</span>
            <span>₹10,000+</span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-modern text-xs font-bold uppercase tracking-[0.3em] text-primary mb-6">Featured Collections</h3>
        <div className="flex flex-col gap-3 text-sm text-gray-500 font-medium">
          <label className="flex items-center gap-3 cursor-pointer hover:text-accent transition-colors">
            <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-accent focus:ring-accent" />
            New Arrivals
          </label>
          <label className="flex items-center gap-3 cursor-pointer hover:text-accent transition-colors">
            <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-accent focus:ring-accent" />
            Bestsellers
          </label>
          <label className="flex items-center gap-3 cursor-pointer hover:text-accent transition-colors">
            <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-accent focus:ring-accent" />
            Limited Edition
          </label>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
