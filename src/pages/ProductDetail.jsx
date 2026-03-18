import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Zap, ArrowLeft, Star, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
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
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]"
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-square bg-gray-50 rounded-xl overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
                    <img src={product.image} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Product Info Section */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
              className="flex flex-col"
            >
              <div className="space-y-4 mb-8">
                <p className="font-modern text-xs font-bold uppercase tracking-[0.4em] text-accent">
                  {product.category}
                </p>
                <h1 className="font-modern text-3xl sm:text-4xl md:text-6xl font-bold tracking-tighter text-primary leading-tight uppercase italic underline decoration-accent/10 underline-offset-8">
                  {product.name}
                </h1>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-1 text-accent">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill={i < product.rating ? "currentColor" : "none"} />
                    ))}
                    <span className="text-xs font-bold ml-2 text-gray-400">({product.reviews} Reviews)</span>
                  </div>
                  <div className="h-4 w-px bg-gray-100"></div>
                  <p className="text-xs font-bold uppercase tracking-widest text-green-500">In Stock</p>
                </div>
              </div>

              <div className="space-y-6 mb-12">
                <p className="font-modern text-4xl font-bold text-primary">₹{product.price.toLocaleString()}</p>
                <p className="text-gray-500 leading-relaxed max-w-lg">
                  {product.description || "A masterfully crafted piece for your home, blending traditional aesthetics with modern design sensitivities. Perfect for creating an atmosphere of refined elegance and spiritual serenity."}
                </p>
              </div>

              <div className="space-y-8 mb-12">
                <div className="flex items-center gap-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Quantity</p>
                  <div className="flex items-center border border-gray-100 rounded-full h-12">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-6 hover:text-accent font-bold transition-colors"
                    >-</button>
                    <span className="w-8 text-center font-bold">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-6 hover:text-accent font-bold transition-colors"
                    >+</button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button 
                    onClick={() => {
                      addToCart(product, quantity);
                      showToast(`${quantity}x ${product.name} added to cart!`, 'cart', 2000);
                    }}
                    className="h-16 bg-primary text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-primary/90 active:scale-95 transition-all flex items-center justify-center gap-3 shadow-xl shadow-primary/10"
                  >
                    <ShoppingCart size={18} /> Add to Cart
                  </button>
                  <button 
                    onClick={() => { 
                      addToCart(product, quantity);
                      showToast(`${quantity}x ${product.name} added! Redirecting to cart...`, 'cart', 1500);
                      setTimeout(() => navigate('/cart'), 800);
                    }}
                    className="h-16 border-2 border-primary text-primary rounded-full font-bold uppercase tracking-widest text-xs hover:bg-primary hover:text-white active:scale-95 transition-all flex items-center justify-center gap-3"
                  >
                    <Zap size={18} /> Buy Now
                  </button>
                </div>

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
                  className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-gray-400 hover:text-accent transition-colors active:scale-95"
                >
                  <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} className={isWishlisted ? "text-red-500" : ""} />
                  {isWishlisted ? "In Wishlist" : "Add to Wishlist"}
                </button>
              </div>

              {/* Benefits */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 py-8 border-t border-gray-50 text-[10px] uppercase font-bold tracking-widest text-gray-400">
                <div className="flex items-center gap-3 group">
                  <div className="p-2 bg-gray-50 rounded-lg text-accent group-hover:bg-accent group-hover:text-white transition-all"><ShieldCheck size={16} /></div>
                  1 Year Warranty
                </div>
                <div className="flex items-center gap-3 group">
                  <div className="p-2 bg-gray-50 rounded-lg text-accent group-hover:bg-accent group-hover:text-white transition-all"><Truck size={16} /></div>
                  Free Shipping
                </div>
                <div className="flex items-center gap-3 group">
                  <div className="p-2 bg-gray-50 rounded-lg text-accent group-hover:bg-accent group-hover:text-white transition-all"><RefreshCcw size={16} /></div>
                  30 Day Returns
                </div>
                <div className="flex items-center gap-3 group">
                  <div className="p-2 bg-gray-50 rounded-lg text-accent group-hover:bg-accent group-hover:text-white transition-all"><ShieldCheck size={16} /></div>
                  Authentic Item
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

      <Footer />
    </div>
  );
};

export default ProductDetail;
