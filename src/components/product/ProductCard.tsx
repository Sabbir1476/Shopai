import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import type { Product } from '../../types';

interface ProductCardProps {
  product: Product;
  onAddToCart?: () => void;
  onToggleWishlist?: () => void;
  isWishlisted?: boolean;
}

export default function ProductCard({ product, onAddToCart, onToggleWishlist, isWishlisted }: ProductCardProps) {
  const discount = product.compare_price > 0
    ? Math.round(((product.compare_price - product.price) / product.compare_price) * 100)
    : 0;

  return (
    <div className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700">
      <div className="relative overflow-hidden">
        <Link to={`/products/${product.slug}`}>
          <img
            src={product.images[0] || 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=600'}
            alt={product.name}
            className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
        {discount > 0 && (
          <span className="absolute top-3 left-3 px-2 py-1 text-xs font-bold bg-rose-500 text-white rounded-lg">
            -{discount}%
          </span>
        )}
        {product.featured && (
          <span className="absolute top-3 right-3 px-2 py-1 text-xs font-bold bg-amber-500 text-white rounded-lg">
            Featured
          </span>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {onToggleWishlist && (
            <button
              onClick={onToggleWishlist}
              className={`p-2 rounded-lg backdrop-blur-sm transition-colors ${
                isWishlisted ? 'bg-rose-500 text-white' : 'bg-white/90 text-gray-700 hover:bg-rose-50'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          )}
          {onAddToCart && (
            <button
              onClick={onAddToCart}
              className="p-2 rounded-lg bg-emerald-500 text-white hover:bg-emerald-600 transition-colors backdrop-blur-sm"
            >
              <ShoppingCart className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
      <Link to={`/products/${product.slug}`} className="block p-4">
        {product.category && (
          <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400 mb-1">{product.category.name}</p>
        )}
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-2 mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-1 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${i < Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-300 dark:text-gray-600'}`}
            />
          ))}
          <span className="text-xs text-gray-500 ml-1">({product.num_reviews})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900 dark:text-white">${product.price.toFixed(2)}</span>
          {product.compare_price > 0 && (
            <span className="text-sm text-gray-400 line-through">${product.compare_price.toFixed(2)}</span>
          )}
        </div>
        {product.stock <= 5 && product.stock > 0 && (
          <p className="text-xs text-amber-600 mt-1">Only {product.stock} left</p>
        )}
        {product.stock === 0 && (
          <p className="text-xs text-rose-600 mt-1">Out of stock</p>
        )}
      </Link>
    </div>
  );
}
