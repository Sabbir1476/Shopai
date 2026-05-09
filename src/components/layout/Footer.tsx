import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="text-xl font-bold text-white">Shopai</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">Discover amazing products at unbeatable prices. Your one-stop destination for everything you need.</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/products" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">All Products</Link></li>
              <li><Link to="/products?category=electronics" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">Electronics</Link></li>
              <li><Link to="/products?category=clothing" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">Clothing</Link></li>
              <li><Link to="/products?category=home" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">Home & Living</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">Help Center</Link></li>
              <li><Link to="/" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">Shipping Info</Link></li>
              <li><Link to="/" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">Returns</Link></li>
              <li><Link to="/" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-gray-400"><MapPin className="w-4 h-4 text-emerald-400 shrink-0" /> Daffodil Smart city , Ashulia</li>
              <li className="flex items-center gap-3 text-sm text-gray-400"><Phone className="w-4 h-4 text-emerald-400 shrink-0" /> 01789974068</li>
              <li className="flex items-center gap-3 text-sm text-gray-400"><Mail className="w-4 h-4 text-emerald-400 shrink-0" /> sabbirr@shopai.com</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800">
          <p className="text-sm text-gray-500 text-center">&copy; {new Date().getFullYear()} Shopai. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
