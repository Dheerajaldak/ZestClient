import React from 'react';
import { Instagram, Youtube, Facebook, Twitter, Mail, Phone, MapPin, ArrowUpRight, ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B0B0D] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-16 md:pt-20 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="flex items-center gap-3 group w-fit">
              <div className="w-11 h-11 bg-accent rounded-2xl flex items-center justify-center text-primary-dark font-black text-xl font-display group-hover:scale-[1.02] transition">
                Z
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-xl font-extrabold font-display tracking-tight">Zest</span>
                <span className="text-sm font-semibold text-white/70">Enterprise</span>
              </div>
            </Link>

            <p className="text-white/70 leading-relaxed max-w-md">
              Premium decor essentials for celebrations — backdrops, pooja articles, brass collection and return gifts.
            </p>

            <div className="flex items-center gap-3">
              {[Instagram, Youtube, Facebook, Twitter].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-11 h-11 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center text-white/70 hover:text-white hover:border-white/20 hover:bg-white/10 transition"
                  aria-label="Social link"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>

            <div className="pt-2">
              <p className="text-xs font-semibold text-white/50">Payments</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {['UPI', 'Cards', 'NetBanking', 'COD'].map((p) => (
                  <span
                    key={p}
                    className="px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 text-xs font-semibold text-white/70"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-4">
              <p className="text-sm font-bold text-white">Shop</p>
              <ul className="space-y-3 text-sm">
                {[
                  { name: 'Shop All', path: '/shop' },
                  { name: 'Backdrops', path: '/shop?category=Backdrops%20%26%20Wall%20Decor' },
                  { name: 'Pooja Articles', path: '/shop?category=Pooja%20Articles' },
                  { name: 'Return Gifts', path: '/shop?category=Return%20Gifts' }
                ].map((item) => (
                  <li key={item.name}>
                    <Link to={item.path} className="text-white/70 hover:text-white transition">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <p className="text-sm font-bold text-white">Company</p>
              <ul className="space-y-3 text-sm">
                {[
                  { name: 'About Us', path: '#' },
                  { name: 'Store Policy', path: '#' },
                  { name: 'Sustainability', path: '#' },
                  { name: 'Contact', path: '#' }
                ].map((item) => (
                  <li key={item.name}>
                    <Link to={item.path} className="text-white/70 hover:text-white transition">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <p className="text-sm font-bold text-white">Help</p>
              <ul className="space-y-3 text-sm">
                {[
                  { name: 'Track Order', path: '/track-order' },
                  { name: 'Support', path: '/support' },
                  { name: 'Shipping', path: '#' },
                  { name: 'Returns', path: '#' }
                ].map((item) => (
                  <li key={item.name}>
                    <Link to={item.path} className="text-white/70 hover:text-white transition">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-sm font-bold text-white">Contact</p>
            <div className="space-y-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 flex items-start gap-3">
                <MapPin className="text-accent shrink-0 mt-0.5" size={18} />
                <p className="text-sm text-white/75 leading-relaxed">
                  No.62/2, Marsur, Bangalore, Karnataka, 562106
                </p>
              </div>

              <a
                href="mailto:info@zestenterprise.com"
                className="rounded-2xl border border-white/10 bg-white/5 p-4 flex items-center justify-between gap-3 hover:bg-white/10 transition"
              >
                <div className="flex items-center gap-3">
                  <Mail className="text-accent" size={18} />
                  <span className="text-sm font-semibold text-white/85">info@zestenterprise.com</span>
                </div>
                <ArrowUpRight size={18} className="text-white/60" />
              </a>

              <a
                href="tel:+919999999999"
                className="rounded-2xl border border-white/10 bg-white/5 p-4 flex items-center justify-between gap-3 hover:bg-white/10 transition"
              >
                <div className="flex items-center gap-3">
                  <Phone className="text-accent" size={18} />
                  <span className="text-sm font-semibold text-white/85">+91 999 999 9999</span>
                </div>
                <ArrowUpRight size={18} className="text-white/60" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/55">
            © 2026 Zest Enterprise. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-sm">
            {['Terms', 'Privacy', 'Cookies'].map((label) => (
              <a key={label} href="#" className="text-white/55 hover:text-white transition">
                {label}
              </a>
            ))}
          </div>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white/80 hover:bg-white/10 transition"
          >
            Back to top <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
