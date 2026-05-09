import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/useRedux';
import { fetchProducts, fetchCategories, setFilter } from '../../redux/productsSlice';
import { addToCart } from '../../redux/cartSlice';
import { addToWishlist, removeFromWishlist, fetchWishlist } from '../../redux/wishlistSlice';
import { setSidebarOpen } from '../../redux/uiSlice';
import ProductCard from '../../components/product/ProductCard';
import FilterSidebar from '../../components/product/FilterSidebar';
import { ProductCardSkeleton } from '../../components/ui/LoadingSkeleton';
import toast from 'react-hot-toast';

export default function ProductListingPage() {
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams();
  const { products, loading, pagination, filters } = useAppSelector(s => s.products);
  const { items: wishlistItems } = useAppSelector(s => s.wishlist);
  const { user } = useAppSelector(s => s.auth);

  useEffect(() => {
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    if (category) dispatch(setFilter({ category }));
    if (search) dispatch(setFilter({ search }));
  }, [searchParams, dispatch]);

  useEffect(() => {
    dispatch(fetchCategories());
    if (user) dispatch(fetchWishlist());
  }, [dispatch, user]);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch, filters, pagination.page]);

  const handleAddToCart = (productId: string) => {
    if (!user) { toast.error('Please sign in'); return; }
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

  const totalPages = Math.ceil(pagination.total / pagination.limit);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">All Products</h1>
            <p className="text-sm text-gray-500 mt-1">{pagination.total} products found</p>
          </div>
          <button
            onClick={() => dispatch(setSidebarOpen(true))}
            className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="flex gap-8">
          <FilterSidebar />

          <div className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => <ProductCardSkeleton key={i} />)}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-500 dark:text-gray-400 text-lg">No products found</p>
                <p className="text-sm text-gray-400 mt-1">Try adjusting your filters</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={() => handleAddToCart(product.id)}
                      onToggleWishlist={() => handleToggleWishlist(product.id)}
                      isWishlisted={wishlistItems.some(i => i.product_id === product.id)}
                    />
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-8">
                    <button
                      onClick={() => dispatch({ type: 'products/setPage', payload: Math.max(1, pagination.page - 1) })}
                      disabled={pagination.page === 1}
                      className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg disabled:opacity-40"
                    >
                      Previous
                    </button>
                    {Array.from({ length: Math.min(totalPages, 5) }).map((_, i) => {
                      const page = i + 1;
                      return (
                        <button
                          key={page}
                          onClick={() => dispatch({ type: 'products/setPage', payload: page })}
                          className={`w-10 h-10 text-sm font-medium rounded-lg ${
                            pagination.page === page
                              ? 'bg-emerald-600 text-white'
                              : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
                          }`}
                        >
                          {page}
                        </button>
                      );
                    })}
                    <button
                      onClick={() => dispatch({ type: 'products/setPage', payload: Math.min(totalPages, pagination.page + 1) })}
                      disabled={pagination.page === totalPages}
                      className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
