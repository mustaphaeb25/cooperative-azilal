import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import type { CartItem as CartItemType } from '@/types/cart.types';
import { formatPrice } from '@/utils/formatPrice';
import { getImageUrl } from '@/utils/getImageUrl';
import { cn } from '@/utils/cn';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

export function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const { product, quantity } = item;

  const handleIncrement = () => {
    if (quantity < product.stock) {
      onUpdateQuantity(product.id, quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      onUpdateQuantity(product.id, quantity - 1);
    }
  };

  return (
    <div className={cn(
      'flex gap-4 p-4 bg-white rounded-lg border',
      'transition-all duration-200 hover:shadow-md'
    )}>
      {/* Image */}
      <Link to={`/products/${product.id}`} className="shrink-0">
        <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
          {product.image ? (
            <img
              src={getImageUrl(product.image)}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-secondary-400">
              🛍️
            </div>
          )}
        </div>
      </Link>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <Link to={`/products/${product.id}`}>
          <h4 className="font-medium text-secondary-900 hover:text-primary-600 transition-colors line-clamp-1">
            {product.name}
          </h4>
        </Link>
        
        {product.category && (
          <p className="text-sm text-secondary-500 mb-2">{product.category.name}</p>
        )}

        <div className="flex items-center justify-between mt-2">
          {/* Quantity Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleDecrement}
              disabled={quantity <= 1}
              className="w-8 h-8 flex items-center justify-center rounded-lg border hover:bg-secondary-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-10 text-center font-medium">{quantity}</span>
            <button
              onClick={handleIncrement}
              disabled={quantity >= product.stock}
              className="w-8 h-8 flex items-center justify-center rounded-lg border hover:bg-secondary-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          {/* Price & Remove */}
          <div className="flex items-center gap-4">
            <span className="font-semibold text-primary-600">
              {formatPrice(product.price * quantity)}
            </span>
            <button
              onClick={() => onRemove(product.id)}
              className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartItem;