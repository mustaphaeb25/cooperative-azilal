import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  SlidersHorizontal, X, ChevronRight, Home,
  Leaf, Sparkles
} from 'lucide-react';
import { productsService } from '@/services/products.service';
import { categoriesService } from '@/services/categories.service';
import { cartService } from '@/services/cart.service';
import type { Product, Category } from '@/types/product.types';
import { ProductCard } from '@/components/features/ProductCard';
import { SearchBar } from '@/components/features/SearchBar';
import { Pagination } from '@/components/ui/Pagination';
import { Spinner } from '@/components/ui/Spinner';
import Button from '@/components/ui/Button';
import { useUIStore } from '@/store/uiStore';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { cn } from '@/utils/cn';

// Category groups - dynamically generated from fetched categories
const getCategoryGroups = (categories: Category[]) => {
  const foodPantry = ['Oils & Vinegars', 'Honey & Sweeteners', 'Spices & Herbs', 'Dried Fruits & Nuts'];
  const beautyCare = ['Facial Oils & Serums', 'Hair Care', 'Rose Water', 'Essential Oils'];
  
  return [
    {
      title: 'Food & Pantry',
      icon: <Leaf className="h-4 w-4" />,
      categories: foodPantry,
      categoryNames: categories.filter(c => foodPantry.includes(c.name)).map(c => c.name),
    },
    {
      title: 'Beauty & Personal Care',
      icon: <Sparkles className="h-4 w-4" />,
      categories: beautyCare,
      categoryNames: categories.filter(c => beautyCare.includes(c.name)).map(c => c.name),
    },
  ];
};

export function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { t } = useTranslation();
  const { addToast } = useUIStore();
  const { isAuthenticated } = useAuthStore();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, limit: 12, total: 0, totalPages: 0 });
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const currentPage = parseInt(searchParams.get('page') || '1');
  const selectedCategoryName = searchParams.get('category') || '';
  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const decodedCategory = selectedCategoryName ? decodeURIComponent(selectedCategoryName).trim() : '';
        const isFoodPantry = decodedCategory === 'Food & Pantry';
        const isBeautyCare = decodedCategory === 'Beauty & Personal Care';
        
        let categoryNameParam = '';
        let categoryNamesParam: string[] | undefined;
        
        if (decodedCategory) {
          if (isFoodPantry) {
            categoryNamesParam = ['Oils & Vinegars', 'Honey & Sweeteners', 'Spices & Herbs', 'Dried Fruits & Nuts'];
          } else if (isBeautyCare) {
            categoryNamesParam = ['Facial Oils & Serums', 'Hair Care', 'Rose Water', 'Essential Oils'];
          } else {
            categoryNameParam = decodedCategory;
          }
        }
        
        const [catsRes, productsRes] = await Promise.all([
          categoriesService.getCategories(),
          productsService.getProducts({
            page: currentPage,
            limit: pagination.limit,
            ...(searchQuery && { search: searchQuery }),
            ...(categoryNameParam && { categoryName: categoryNameParam }),
            ...(categoryNamesParam && { categoryNames: categoryNamesParam }),
          }),
        ]);

        if (catsRes.success) setCategories(catsRes.data);

        if (productsRes.success && productsRes.data) {
          const allProducts = productsRes.data.data || [];
          
          setProducts(allProducts);
          const totalProducts = allProducts.length;
          const totalPages = Math.ceil(totalProducts / pagination.limit) || 1;
          setPagination(prev => ({
            ...prev,
            page: 1,
            total: totalProducts,
            totalPages,
          }));
        }
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [currentPage, selectedCategoryName, searchQuery, pagination.limit]);

  const handlePageChange = (page: number) => {
    setSearchParams(prev => {
      prev.set('page', page.toString());
      return prev;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = async (productId: string) => {
    const token = localStorage.getItem('accessToken');
    if (!isAuthenticated || !token) {
      addToast({ type: 'warning', message: 'Please login to add items to cart' });
      return;
    }

    try {
      const res = await cartService.addItem({ productId, quantity: 1 });
      if (res.success) {
        useCartStore.getState().setItems(res.data.items);
        addToast({ type: 'success', message: 'Added to cart' });
      }
    } catch (error: any) {
      const msg = error?.response?.data?.message || error?.message || 'Failed to add to cart';
      addToast({ type: 'error', message: msg });
    }
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  // Breadcrumb
  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Shop', path: '/shop' },
  ];
  if (searchQuery) {
    breadcrumbs.push({ label: `Search: "${searchQuery}"`, path: '' });
  }
  if (selectedCategoryName) {
    const cat = categories.find(c => c.name?.toLowerCase() === selectedCategoryName.toLowerCase());
    if (cat) breadcrumbs.push({ label: cat.name, path: '' });
  }

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Breadcrumb + Header */}
      <div className="bg-white border-b border-cream-200">
        <div className="container-wide py-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-cream-500 mb-4">
            {breadcrumbs.map((crumb, i) => (
              <div key={i} className="flex items-center gap-2">
                {i === 0 && <Home className="h-3.5 w-3.5" />}
                {crumb.path ? (
                  <Link to={crumb.path} className="hover:text-olive-700 transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-olive-700 font-medium">{crumb.label}</span>
                )}
                {i < breadcrumbs.length - 1 && <ChevronRight className="h-3.5 w-3.5" />}
              </div>
            ))}
          </nav>

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-olive-900">
                {searchQuery ? `Results for "${searchQuery}"` : 'Shop'}
              </h1>
              {selectedCategoryName && (
                <p className="text-cream-600 mt-1">
                  Category: {categories.find(c => c.name?.toLowerCase() === selectedCategoryName.toLowerCase())?.name}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="w-full md:w-72">
                <SearchBar />
              </div>

              {/* Mobile filter toggle */}
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="md:hidden flex items-center gap-2 px-4 py-2.5 bg-olive-700 text-white rounded-xl font-medium"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </button>
            </div>
          </div>

          {/* Active filters */}
          {(selectedCategoryName || searchQuery) && (
            <div className="flex items-center gap-2 mt-4 flex-wrap">
              <span className="text-sm text-cream-500">Active filters:</span>
              {selectedCategoryName && (
                <button
                  onClick={() => setSearchParams(prev => { prev.delete('category'); return prev; })}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-olive-100 text-olive-800 rounded-lg text-sm font-medium hover:bg-olive-200 transition-colors"
                >
                  {selectedCategoryName}
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              {searchQuery && (
                <button
                  onClick={() => setSearchParams(prev => { prev.delete('search'); return prev; })}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-olive-100 text-olive-800 rounded-lg text-sm font-medium hover:bg-olive-200 transition-colors"
                >
                  "{searchQuery}"
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                onClick={clearFilters}
                className="text-sm text-terracotta-500 hover:text-terracotta-600 font-medium"
              >
                Clear all
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="container-wide py-8">
        <div className="flex gap-8">
          {/* ===== Sidebar Filters (Desktop) ===== */}
          <aside
            className={cn(
              'w-64 shrink-0 transition-all duration-300',
              'hidden md:block'
            )}
          >
            <div className="bg-white rounded-2xl shadow-soft p-6 sticky top-28">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-olive-900 text-lg">Categories</h3>
                {(selectedCategoryName) && (
                  <button
                    onClick={clearFilters}
                    className="text-xs text-terracotta-500 hover:text-terracotta-600 font-medium"
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* All */}
              <Link
                to="/shop"
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors mb-2',
                  !selectedCategoryName
                    ? 'bg-olive-700 text-white'
                    : 'text-olive-700 hover:bg-cream-100'
                )}
              >
                All Products
              </Link>

              {/* Category groups */}
              {getCategoryGroups(categories).map((group) => (
                <div key={group.title} className="mb-4">
                  <Link
                    to={`/shop?category=${encodeURIComponent(group.title)}`}
                    className={cn(
                      'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-bold transition-colors',
                      selectedCategoryName === group.title
                        ? 'bg-olive-100 text-olive-800'
                        : 'text-olive-800 hover:bg-cream-100'
                    )}
                  >
                    <span className="text-olive-600">{group.icon}</span>
                    <span className="text-xs font-bold uppercase tracking-wide">{group.title}</span>
                  </Link>
                  <div className="ml-4 space-y-0.5">
                    {categories
                      .filter(cat => group.categories.includes(cat.name))
                      .map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/shop?category=${encodeURIComponent(cat.name)}`}
                          className={cn(
                            'flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors',
                            selectedCategoryName === cat.name
                              ? 'bg-olive-100 text-olive-800 font-semibold'
                              : 'text-olive-600 hover:bg-cream-100'
                          )}
                        >
                          {cat.name}
                        </Link>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* Mobile filter overlay */}
          {isFilterOpen && (
            <div className="fixed inset-0 z-50 md:hidden">
              <div className="absolute inset-0 bg-black/50" onClick={() => setIsFilterOpen(false)} />
              <div className="absolute left-0 top-0 bottom-0 w-80 bg-white overflow-y-auto animate-slide-in-left">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-olive-900 text-lg">Filters</h3>
                    <button
                      onClick={() => setIsFilterOpen(false)}
                      className="p-2 hover:bg-cream-100 rounded-lg transition-colors"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  {/* Same sidebar content */}
                  <Link
                    to="/shop"
                    className={cn(
                      'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors mb-2',
                      !selectedCategoryName
                        ? 'bg-olive-700 text-white'
                        : 'text-olive-700 hover:bg-cream-100'
                    )}
                    onClick={() => setIsFilterOpen(false)}
                  >
                    All Products
                  </Link>
                  {getCategoryGroups(categories).map((group) => (
                    <div key={group.title} className="mb-4">
                      <div className="flex items-center gap-2 px-3 py-2 text-olive-800">
                        <span className="text-olive-600">{group.icon}</span>
                        <span className="text-xs font-bold uppercase tracking-wide">{group.title}</span>
                      </div>
                      <div className="ml-4 space-y-0.5">
                        {categories
                          .filter(cat => group.categories.includes(cat.name))
                          .map((cat) => (
                            <Link
                              key={cat.id}
                              to={`/shop?category=${encodeURIComponent(cat.name)}`}
                              className={cn(
                                'flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors',
                                selectedCategoryName === cat.name
                                  ? 'bg-olive-100 text-olive-800 font-semibold'
                                  : 'text-olive-600 hover:bg-cream-100'
                              )}
                              onClick={() => setIsFilterOpen(false)}
                            >
                              {cat.name}
                            </Link>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ===== Products Grid ===== */}
          <main className="flex-1 min-w-0">
            {/* Results count */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-cream-600 text-sm">
                {isLoading ? 'Loading...' : `${pagination.total} product${pagination.total !== 1 ? 's' : ''} found`}
              </p>
            </div>

            {isLoading ? (
              <div className="flex justify-center py-20">
                <Spinner size="lg" />
              </div>
            ) : products && products.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                  ))}
                </div>

                {pagination.totalPages > 1 && (
                  <div className="mt-12 flex justify-center">
                    <Pagination
                      currentPage={pagination.page}
                      totalPages={pagination.totalPages}
                      onPageChange={handlePageChange}
                    />
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-20">
                <span className="text-6xl block mb-4">🔍</span>
                <h3 className="text-xl font-bold text-olive-900 mb-2">No products found</h3>
                <p className="text-cream-600 mb-6">
                  {searchQuery
                    ? `We couldn't find any products matching "${searchQuery}"`
                    : 'Try selecting a different category'}
                </p>
                <Link to="/shop">
                  <Button variant="outline" className="border-olive-700 text-olive-700">
                    View All Products
                  </Button>
                </Link>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default Shop;
