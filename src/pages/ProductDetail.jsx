import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Zap, Star, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useShop } from '../context/ShopContext';
import ProductSlider from '../components/ProductSlider';

const ProductDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { products, addToCart, addToWishlist, removeFromWishlist, isInWishlist, showToast } = useShop();
  const product = products.find((p) => p.id === parseInt(id));
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  const images = product?.images?.length ? product.images : [product?.image].filter(Boolean);
  const [selectedImage, setSelectedImage] = useState(images[0] || product?.image);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold">Product not found</h2>
          <Link to="/shop" className="text-accent font-bold uppercase tracking-widest border-b-2 border-accent">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id);

  return (
    <div className="min-h-screen bg-white font-base">
      <Navbar />
      
      <main className="pt-48 pb-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Breadcrumbs */}
          <div className="mb-12 flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
            <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
            <span className="text-primary">{product.name}</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-32">
            {/* Product Image Section */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
              className="space-y-6"
            >
              <div className="aspect-square bg-gray-50 rounded-3xl overflow-hidden group">
                <img 
                  src={selectedImage}
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]"
                />
              </div>
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImage(img)}
                      className={`aspect-square bg-gray-50 rounded-xl overflow-hidden focus:outline-none focus:ring-2 focus:ring-accent transition-all ${selectedImage === img ? 'ring-2 ring-accent' : 'hover:opacity-80'}`}
                    >
                      <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Info Section (sticky card layout) */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
              className="flex flex-col"
            >
              <div className="space-y-6 rounded-3xl border border-gray-100 bg-white p-8 shadow-lg shadow-gray-100">
                <div className="space-y-3">
                  <p className="font-modern text-xs font-bold uppercase tracking-[0.4em] text-accent">
                    {product.category}
                  </p>
                  <h1 className="font-modern text-3xl md:text-4xl font-bold tracking-tight text-primary leading-tight">
                    {product.name}
                  </h1>
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-1 text-accent">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill={i < product.rating ? "currentColor" : "none"} />
                      ))}
                      <span className="text-xs font-bold ml-2 text-gray-400">({product.reviews} Reviews)</span>
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-green-600">In Stock</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  <div className="text-4xl font-bold text-primary">₹{product.price.toLocaleString()}</div>
                  <div className="rounded-full bg-green-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-green-700">
                    Best Seller
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-gray-50 px-4 py-3 text-xs font-semibold text-gray-700">
                    <span className="block text-gray-500 text-[10px]">Ships in</span>
                    2-3 business days
                  </div>
                  <div className="rounded-xl bg-gray-50 px-4 py-3 text-xs font-semibold text-gray-700">
                    <span className="block text-gray-500 text-[10px]">Return</span>
                    30 day returns
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-full sm:w-auto">
                    <label className="text-xs font-semibold uppercase tracking-widest text-gray-400">Quantity</label>
                    <div className="mt-2 flex items-center border border-gray-100 rounded-full h-12">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-5 hover:text-accent font-bold transition-colors active:scale-95"
                        aria-label="Decrease quantity"
                      >-
                      </button>
                      <span className="w-10 text-center font-bold" aria-live="polite">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-5 hover:text-accent font-bold transition-colors active:scale-95"
                        aria-label="Increase quantity"
                      >+
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      onClick={() => {
                        addToCart(product, quantity);
                        showToast(`${quantity}x ${product.name} added to cart!`, 'cart', 2000);
                      }}
                      className="h-14 w-full bg-primary text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-primary/90 active:scale-95 transition-all flex items-center justify-center gap-2"
                    >
                      <ShoppingCart size={18} /> Add to Cart
                    </button>
                    <button
                      onClick={() => {
                        addToCart(product, quantity);
                        showToast(`${quantity}x ${product.name} added! Redirecting to cart...`, 'cart', 1500);
                        setTimeout(() => navigate('/cart'), 800);
                      }}
                      className="h-14 w-full border-2 border-primary text-primary rounded-full font-bold uppercase tracking-widest text-xs hover:bg-primary hover:text-white active:scale-95 transition-all flex items-center justify-center gap-2"
                    >
                      <Zap size={18} /> Buy Now
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} className={isWishlisted ? "text-red-500" : ""} />
                  <button
                    onClick={() => {
                      if (isWishlisted) {
                        removeFromWishlist(product.id);
                        showToast('Removed from wishlist', 'success', 2000);
                      } else {
                        addToWishlist(product);
                        showToast('Added to wishlist ❤️', 'wishlist', 2000);
                      }
                    }}
                    className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 hover:text-accent transition-colors active:scale-95"
                  >
                    {isWishlisted ? "In Wishlist" : "Add to Wishlist"}
                  </button>
                </div>
              </div>

              {/* Tab Section */}
              <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                  <div className="flex gap-2 bg-gray-50 rounded-full p-1">
                    {[
                      { id: 'description', label: 'Description' },
                      { id: 'details', label: 'Details' },
                      { id: 'reviews', label: 'Reviews' },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold transition ${activeTab === tab.id ? 'bg-primary text-white' : 'text-gray-500 hover:bg-gray-100'}`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                  <span className="text-xs text-gray-500">Updated 2 days ago</span>
                </div>

                <div className="text-sm leading-relaxed text-gray-600 space-y-4">
                  {activeTab === 'description' && (
                    <p>{product.description || 'No description available for this product yet.'}</p>
                  )}

                  {activeTab === 'details' && (
                    <ul className="list-disc list-inside space-y-2">
                      <li>Material: {product.material || 'Handcrafted materials'}</li>
                      <li>Dimensions: {product.dimensions || 'Varies by item'}</li>
                      <li>Weight: {product.weight || 'Lightweight'}</li>
                      <li>Care: {product.care || 'Wipe clean with a dry cloth'}</li>
                    </ul>
                  )}

                  {activeTab === 'reviews' && (
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">A</div>
                        <div>
                          <div className="flex items-center gap-2 text-sm font-semibold">
                            <span>Anna</span>
                            <span className="text-gray-400 text-xs">• 2 days ago</span>
                          </div>
                          <div className="flex items-center gap-1 text-yellow-500">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={14} fill={i < 5 ? 'currentColor' : 'none'} />
                            ))}
                          </div>
                          <p className="text-gray-600 text-sm mt-2">Absolutely love this! The quality is superb and it added so much character to my space.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">R</div>
                        <div>
                          <div className="flex items-center gap-2 text-sm font-semibold">
                            <span>Rahul</span>
                            <span className="text-gray-400 text-xs">• 1 week ago</span>
                          </div>
                          <div className="flex items-center gap-1 text-yellow-500">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={14} fill={i < 4 ? 'currentColor' : 'none'} />
                            ))}
                          </div>
                          <p className="text-gray-600 text-sm mt-2">Nice product, good value for money. Shipping was fast and packaging was great.</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="pt-24 border-t border-gray-50">
              <ProductSlider 
                title="You May Also Like" 
                subtitle="The Recommendation" 
                products={relatedProducts} 
              />
            </div>
          )}
        </div>
      </main>

      {/* Mobile sticky action bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg md:hidden">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-10 rounded-full border border-gray-200 text-gray-700 flex items-center justify-center hover:bg-gray-100"
              aria-label="Decrease quantity"
            >
              -
            </button>
            <span className="w-10 text-center font-bold">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-10 h-10 rounded-full border border-gray-200 text-gray-700 flex items-center justify-center hover:bg-gray-100"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <button
            onClick={() => {
              addToCart(product, quantity);
              showToast(`${quantity}x ${product.name} added to cart!`, 'cart', 2000);
            }}
            className="flex-1 h-12 bg-primary text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-primary/90 transition-all"
          >
            Add to Cart
          </button>

          <button
            onClick={() => {
              addToCart(product, quantity);
              showToast(`${quantity}x ${product.name} added! Redirecting to cart...`, 'cart', 1500);
              setTimeout(() => navigate('/cart'), 800);
            }}
            className="h-12 px-4 border border-primary text-primary rounded-full font-bold uppercase tracking-widest text-xs hover:bg-primary hover:text-white transition-all"
          >
            Buy Now
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
