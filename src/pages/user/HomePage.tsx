import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, RotateCcw, Headphones } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/useRedux';
import { fetchFeatured, fetchCategories } from '../../redux/productsSlice';
import { addToCart } from '../../redux/cartSlice';
import { addToWishlist, removeFromWishlist, fetchWishlist } from '../../redux/wishlistSlice';
import ProductCard from '../../components/product/ProductCard';
import { ProductCardSkeleton } from '../../components/ui/LoadingSkeleton';
import toast from 'react-hot-toast';

export default function HomePage() {
  const dispatch = useAppDispatch();
  const { featured, categories, loading } = useAppSelector(s => s.products);
  const { items: wishlistItems } = useAppSelector(s => s.wishlist);
  const { user } = useAppSelector(s => s.auth);

  useEffect(() => {
    dispatch(fetchFeatured());
    dispatch(fetchCategories());
    if (user) dispatch(fetchWishlist());
  }, [dispatch, user]);

  const handleAddToCart = (productId: string) => {
    if (!user) { toast.error('Please sign in to add items to cart'); return; }
    dispatch(addToCart({ productId }));
    toast.success('Added to cart');
  };

  const handleToggleWishlist = (productId: string) => {
    if (!user) { toast.error('Please sign in'); return; }
    const isWishlisted = wishlistItems.some(i => i.product_id === productId);
    if (isWishlisted) {
      dispatch(removeFromWishlist(productId));
      toast.success('Removed from wishlist');
    } else {
      dispatch(addToWishlist(productId));
      toast.success('Added to wishlist');
    }
  };

  const features = [
    { icon: Truck, title: 'Free Shipping', desc: 'On orders over $50' },
    { icon: Shield, title: 'Secure Payment', desc: '100% secure checkout' },
    { icon: RotateCcw, title: 'Easy Returns', desc: '30-day return policy' },
    { icon: Headphones, title: '24/7 Support', desc: 'Dedicated support team' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero */}
<section
  className="relative overflow-hidden"
  style={{
    backgroundImage: `url('/hero.jpg')`,   // 👈 put your image in /public folder
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  }}
>
  {/* Dark overlay so text stays readable */}
  <div className="absolute inset-0 bg-black/50" />

  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative">
    <div className="max-w-2xl">
<h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
  Everything You Need,{' '}
  <span className="text-emerald-300">Delivered Fast</span>
</h1>
<p className="mt-4 text-lg text-gray-200 leading-relaxed">
  From fashion to electronics — thousands of products at unbeatable prices. 
  Free shipping on orders over $50.
</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-emerald-700 font-semibold rounded-xl hover:bg-emerald-50 transition-colors">
                Shop Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/products?category=electronics" className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/20">
                Browse Categories
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map(f => (
            <div key={f.title} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 text-center">
              <f.icon className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{f.title}</h3>
              <p className="text-xs text-gray-500 mt-0.5">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Shop by Category</h2>
            <Link to="/products" className="text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.slice(0, 8).map(cat => (
              <Link
                key={cat.id}
                to={`/products?category=${cat.id}`}
                className="group relative overflow-hidden rounded-2xl aspect-square"
              >
                <img
                  src={cat.image_url || `https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=400`}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-white font-semibold text-lg">{cat.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Featured Products</h2>
          <Link to="/products" className="text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : featured.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={() => handleAddToCart(product.id)}
                onToggleWishlist={() => handleToggleWishlist(product.id)}
                isWishlisted={wishlistItems.some(i => i.product_id === product.id)}
              />
            ))
          }
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Shopping?</h2>
          <p className="text-emerald-100 mb-8 max-w-lg mx-auto">Join thousands of happy customers and discover products you'll love.</p>
          <Link to="/products" className="inline-flex items-center gap-2 px-8 py-3 bg-white text-emerald-700 font-semibold rounded-xl hover:bg-emerald-50 transition-colors">
            Explore Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
