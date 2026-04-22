import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import type { Product } from '@/types/product.types';
import { formatPrice } from '@/utils/formatPrice';
import { getImageUrl } from '@/utils/getImageUrl';
import { cn } from '@/utils/cn';

// Category color mapping
const getCategoryColor = (categoryName?: string) => {
  if (!categoryName) return 'olive';
  const name = categoryName.toLowerCase();
  const foodKeywords = ['oil', 'honey', 'spice', 'herb', 'dried', 'nut', 'vinegar', 'food', 'pantry'];
  const beautyKeywords = ['facial', 'serum', 'hair', 'rose', 'essential', 'beauty', 'care', 'personal'];

  if (beautyKeywords.some((kw) => name.includes(kw))) return 'rose';
  if (foodKeywords.some((kw) => name.includes(kw))) return 'olive';
  return 'gold';
};

const categoryColorClasses: Record<string, { bg: string; text: string }> = {
  olive: { bg: 'bg-olive-100/90', text: 'text-olive-800' },
  rose: { bg: 'bg-rose-100/90', text: 'text-rose-800' },
  gold: { bg: 'bg-gold-100/90', text: 'text-gold-800' },
  terracotta: { bg: 'bg-terracotta-100/90', text: 'text-terracotta-800' },
};

interface ProductCardProps {
  product: Product;
  onAddToCart?: (productId: string) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart?.(product.id);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1500);
  };

  const colorKey = getCategoryColor(product.category?.name);
  const colors = categoryColorClasses[colorKey] || categoryColorClasses.olive;

  const reviewsLength = product.reviews?.length ?? 0;
  const averageRating =
    product.averageRating ??
    (reviewsLength > 0
      ? product.reviews!.reduce((sum, r) => sum + r.rating, 0) / reviewsLength
      : 0);

  return (
    <Link
      to={`/products/${product.id}`}
      className="group block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={cn(
          'relative bg-white rounded-2xl overflow-hidden transition-all duration-500',
          'shadow-soft hover:shadow-medium',
          isHovered && '-translate-y-1.5'
        )}
      >
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-cream-100">
          {/* Loading placeholder */}
          {!imageLoaded && <div className="absolute inset-0 shimmer" />}

          {product.image ? (
            <img
              src={getImageUrl(product.image)}
              alt={product.name}
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
              className={cn(
                'w-full h-full object-cover transition-transform duration-700 ease-out',
                isHovered && 'scale-110'
              )}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-5xl opacity-30">
                {colorKey === 'rose' ? '🌹' : colorKey === 'gold' ? '🍯' : '🌿'}
              </span>
            </div>
          )}

          {/* Overlay gradient on hover */}
          <div
            className={cn(
              'absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent transition-opacity duration-500',
              isHovered ? 'opacity-100' : 'opacity-0'
            )}
          />

          {/* Out of stock badge */}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center backdrop-blur-[2px]">
              <span className="bg-terracotta-500 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg">
                Out of Stock
              </span>
            </div>
          )}

          {/* Category badge */}
          {product.category && (
            <div className="absolute top-3 left-3">
              <span
                className={cn(
                  'inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-semibold backdrop-blur-md shadow-sm',
                  colors.bg,
                  colors.text
                )}
              >
                {product.category.name}
              </span>
            </div>
          )}

          {/* Add to cart button (appears on hover) */}
          {product.stock > 0 && (
            <button
              onClick={handleAddToCart}
              className={cn(
                'absolute bottom-3 right-3 w-10 h-10 flex items-center justify-center rounded-xl',
                'transition-all duration-300 shadow-lg',
                addedToCart
                  ? 'bg-olive-600 text-white scale-110'
                  : isHovered
                  ? 'bg-white text-olive-700 hover:bg-olive-700 hover:text-white translate-y-0 opacity-100'
                  : 'translate-y-4 opacity-0'
              )}
              aria-label="Add to cart"
            >
              {addedToCart ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <ShoppingCart className="h-4 w-4" />
              )}
            </button>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Product name */}
          <h3 className="font-semibold text-olive-900 text-base leading-snug mb-1.5 line-clamp-2 group-hover:text-olive-700 transition-colors">
            {product.name}
          </h3>

          {/* Description */}
          {product.description && (
            <p className="text-sm text-cream-600 mb-3 line-clamp-2 leading-relaxed">
              {product.description}
            </p>
          )}

          {/* Rating */}
          {averageRating > 0 && (
            <div className="flex items-center gap-1.5 mb-3">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={cn(
                      'h-3.5 w-3.5',
                      star <= Math.round(averageRating)
                        ? 'fill-gold-400 text-gold-400'
                        : 'fill-cream-200 text-cream-200'
                    )}
                  />
                ))}
              </div>
              <span className="text-xs text-cream-500 font-medium">
                {averageRating.toFixed(1)}
              </span>
              {reviewsLength > 0 && (
                <span className="text-xs text-cream-400">({reviewsLength})</span>
              )}
            </div>
          )}

          {/* Price */}
          <div className="flex items-center justify-between pt-2 border-t border-cream-100">
            <span className="text-lg font-bold text-terracotta-600">
              {formatPrice(product.price)}
            </span>
            {product.stock > 0 && product.stock <= 5 && (
              <span className="text-xs font-medium text-terracotta-500">
                Only {product.stock} left
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
