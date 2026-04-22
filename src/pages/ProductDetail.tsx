import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ShoppingCart, ArrowLeft, Star, Minus, Plus, Truck,
  Shield, RefreshCw, Heart
} from 'lucide-react';
import { productsService } from '@/services/products.service';
import { cartService } from '@/services/cart.service';
import { reviewsService } from '@/services/reviews.service';
import type { Product, Review } from '@/types/product.types';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import { formatPrice, formatDate } from '@/utils/formatPrice';
import { getImageUrl } from '@/utils/getImageUrl';
import { cn } from '@/utils/cn';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { isAuthenticated } = useAuthStore();
  const { addItem } = useCartStore();
  const { addToast } = useUIStore();

  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  // Review form state
  const [reviewRating, setReviewRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewComment, setReviewComment] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      try {
        const res = await productsService.getProductById(id);
        if (res.success && res.data) {
          setProduct(res.data);
        }
      } catch (error) {
        addToast({ type: 'error', message: 'Failed to load product' });
      } finally {
        setIsLoading(false);
      }
    };
    fetchProduct();
  }, [id, addToast]);

  const handleAddToCart = async () => {
    if (!product) return;

    const token = localStorage.getItem('accessToken');
    if (!isAuthenticated || !token) {
      addToast({ type: 'warning', message: 'Please login to add items to cart' });
      navigate('/login');
      return;
    }

    setIsAddingToCart(true);
    try {
      const res = await cartService.addItem({ productId: product.id, quantity });
      if (res.success) {
        useCartStore.getState().setItems(res.data.items);
        setAddedToCart(true);
        addToast({ type: 'success', message: 'Added to cart!' });
        setTimeout(() => setAddedToCart(false), 2000);
      }
    } catch (error: any) {
      const msg = error?.response?.data?.message || error?.message || 'Failed to add to cart';
      addToast({ type: 'error', message: msg });
    } finally {
      setIsAddingToCart(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-olive-200 border-t-olive-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-cream-600 font-medium">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl block mb-4">🔍</span>
          <p className="text-cream-600 mb-4">Product not found</p>
          <Button onClick={() => navigate('/shop')} className="bg-olive-700 hover:bg-olive-800">
            Back to Shop
          </Button>
        </div>
      </div>
    );
  }

  const reviews = product.reviews || [];
  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;

  const features = [
    { icon: <Truck className="h-5 w-5" />, title: 'Free Delivery', desc: 'On orders over 200 MAD' },
    { icon: <Shield className="h-5 w-5" />, title: 'Quality Guarantee', desc: '100% authentic products' },
    { icon: <RefreshCw className="h-5 w-5" />, title: 'Easy Returns', desc: '30-day return policy' },
  ];

  const handleSubmitReview = async () => {
    if (!product || !reviewRating) return;
    
    setIsSubmittingReview(true);
    try {
      const res = await reviewsService.createReview({
        productId: product.id,
        rating: reviewRating,
        comment: reviewComment || undefined,
      });
      
      if (res.success) {
        addToast({ type: 'success', message: 'Review submitted successfully!' });
        setReviewRating(0);
        setReviewComment('');
        // Refresh product to show new review
        const updatedProduct = await productsService.getProductById(product.id);
        if (updatedProduct.success && updatedProduct.data) {
          setProduct(updatedProduct.data);
        }
      }
    } catch (error: any) {
      const msg = error?.response?.data?.message || 'Failed to submit review';
      addToast({ type: 'error', message: msg });
    } finally {
      setIsSubmittingReview(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-cream-200">
        <div className="container-wide py-4">
          <nav className="flex items-center gap-2 text-sm text-cream-500">
            <Link to="/" className="hover:text-olive-700 transition-colors">Home</Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-olive-700 transition-colors">Shop</Link>
            {product.category && (
              <>
                <span>/</span>
                <Link to={`/shop?category=${product.category.id}`} className="hover:text-olive-700 transition-colors">
                  {product.category.name}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-olive-700 font-medium truncate">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="container-wide py-8 md:py-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* ===== Image Section ===== */}
          <div className="space-y-4">
            {/* Main image */}
            <div className="aspect-square bg-white rounded-3xl overflow-hidden shadow-soft">
              {!imageLoaded && <div className="w-full h-full shimmer" />}
              {product.image ? (
                <img
                  src={getImageUrl(product.image)}
                  alt={product.name}
                  onLoad={() => setImageLoaded(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-olive-50 to-cream-100">
                  <span className="text-8xl opacity-30">🛍️</span>
                </div>
              )}
            </div>

            {/* Thumbnails (if multiple images in future) */}
            {product.image && (
              <div className="grid grid-cols-4 gap-3">
                {[product.image].map((img, i) => (
                  <div key={i} className="aspect-square bg-white rounded-xl overflow-hidden shadow-soft border-2 border-olive-600">
                    <img src={getImageUrl(img)} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ===== Details Section ===== */}
          <div className="flex flex-col">
            {/* Category badge */}
            {product.category && (
              <div className="mb-4">
                <Link
                  to={`/shop?category=${product.category.id}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-olive-100 text-olive-800 rounded-lg text-sm font-semibold hover:bg-olive-200 transition-colors"
                >
                  {product.category.name}
                </Link>
              </div>
            )}

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-olive-900 mb-4 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            {averageRating > 0 && (
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-cream-200">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={cn(
                        'h-5 w-5',
                        star <= Math.round(averageRating)
                          ? 'fill-gold-400 text-gold-400'
                          : 'fill-cream-200 text-cream-200'
                      )}
                    />
                  ))}
                </div>
                <span className="text-cream-600 font-medium">
                  {averageRating.toFixed(1)} out of 5
                </span>
                {reviews.length > 0 && (
                  <span className="text-cream-500">({reviews.length} review{reviews.length !== 1 ? 's' : ''})</span>
                )}
              </div>
            )}

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-terracotta-600">
                  {formatPrice(product.price)}
                </span>
              </div>
              <p className="text-sm text-cream-500 mt-1">Tax included. Shipping calculated at checkout.</p>
            </div>

            {/* Description */}
            {product.description && (
              <div className="mb-6">
                <h3 className="font-semibold text-olive-900 mb-2">Description</h3>
                <p className="text-cream-700 leading-relaxed">{product.description}</p>
              </div>
            )}

            {/* Stock status */}
            <div className="mb-6">
              <div className="flex items-center gap-2">
                <div className={cn(
                  'w-3 h-3 rounded-full',
                  product.stock > 0 ? 'bg-olive-500' : 'bg-terracotta-500'
                )} />
                <span className={cn(
                  'font-semibold',
                  product.stock > 0 ? 'text-olive-700' : 'text-terracotta-600'
                )}>
                  {product.stock === 0 ? 'Out of Stock' : product.stock <= 5 ? `Only ${product.stock} left!` : 'In Stock'}
                </span>
              </div>
            </div>

            {/* Quantity selector */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-olive-900 mb-3">Quantity</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  className="w-12 h-12 flex items-center justify-center border-2 border-cream-300 rounded-xl hover:bg-cream-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-16 h-12 flex items-center justify-center text-xl font-bold text-olive-900 border-2 border-cream-300 rounded-xl">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                  className="w-12 h-12 flex items-center justify-center border-2 border-cream-300 rounded-xl hover:bg-cream-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Add to cart */}
            <div className="flex gap-3 mb-8">
              <Button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                isLoading={isAddingToCart}
                size="lg"
                className={cn(
                  'flex-1 text-base py-4',
                  addedToCart && '!bg-olive-600'
                )}
              >
                {addedToCart ? (
                  <>
                    <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Added!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    Add to Cart
                  </>
                )}
              </Button>
              <button
                className="w-14 h-14 flex items-center justify-center border-2 border-cream-300 rounded-xl hover:border-rose-300 hover:bg-rose-50 transition-all"
                aria-label="Add to wishlist"
              >
                <Heart className="h-5 w-5 text-cream-400 hover:text-rose-500" />
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-cream-200">
              {features.map((feature) => (
                <div key={feature.title} className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-olive-50 text-olive-600 rounded-lg flex items-center justify-center shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-olive-900">{feature.title}</p>
                    <p className="text-xs text-cream-500">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ===== Reviews Section ===== */}
        {reviews.length > 0 && (
          <div className="mt-16">
            <div className="bg-white rounded-2xl shadow-soft p-8 md:p-10">
              <h2 className="text-2xl font-bold text-olive-900 mb-8">
                Customer Reviews
                <span className="text-cream-500 font-normal text-lg ml-2">({reviews.length})</span>
              </h2>

              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.id} className="pb-6 border-b border-cream-100 last:border-0 last:pb-0">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-olive-100 to-olive-200 rounded-full flex items-center justify-center text-olive-700 font-bold">
                          {(review.user?.name || 'A')[0].toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold text-olive-900">{review.user?.name || 'Anonymous'}</p>
                          <p className="text-sm text-cream-500">{formatDate(review.createdAt)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={cn(
                              'h-4 w-4',
                              i < review.rating
                                ? 'fill-gold-400 text-gold-400'
                                : 'fill-cream-200 text-cream-200'
                            )}
                          />
                        ))}
                      </div>
                    </div>
                    {review.comment && (
                      <p className="text-cream-700 leading-relaxed ml-13">{review.comment}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===== Add Review Section ===== */}
        {isAuthenticated && (
          <div className="mt-12">
            <div className="bg-white rounded-2xl shadow-soft p-8 md:p-10">
              <h2 className="text-2xl font-bold text-olive-900 mb-6">Write a Review</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-olive-700 mb-2">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1"
                      >
                        <Star
                          className={cn(
                            'h-8 w-8 transition-colors',
                            star <= (hoverRating || reviewRating)
                              ? 'fill-gold-400 text-gold-400'
                              : 'fill-cream-200 text-cream-200'
                          )}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-olive-700 mb-2">
                    Your Review (optional)
                  </label>
                  <textarea
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share your experience with this product..."
                    className="w-full px-4 py-3 border border-cream-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    rows={4}
                  />
                </div>
                
                <Button
                  onClick={handleSubmitReview}
                  isLoading={isSubmittingReview}
                  disabled={!reviewRating}
                >
                  Submit Review
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetail;
