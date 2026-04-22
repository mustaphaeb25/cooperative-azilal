import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ShoppingBag } from 'lucide-react';
import { cartService } from '@/services/cart.service';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import { CartItem } from '@/components/features/CartItem';
import { OrderSummary } from '@/components/features/OrderSummary';
import Button from '@/components/ui/Button';
import { Spinner } from '@/components/ui/Spinner';
import { formatPrice } from '@/utils/formatPrice';

export function Cart() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { isAuthenticated } = useAuthStore();
  const { items, setItems, updateQuantity, removeItem, clearCart } = useCartStore();
  const { addToast } = useUIStore();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) return;
    
    const fetchCart = async () => {
      setIsLoading(true);
      try {
        const res = await cartService.getCart();
        if (res.success) {
          setItems(res.data.items);
        }
      } catch (error) {
        console.error('Failed to fetch cart:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchCart();
  }, [isAuthenticated, setItems]);

  const handleUpdateQuantity = async (productId: string, quantity: number) => {
    if (!isAuthenticated) {
      updateQuantity(productId, quantity);
      return;
    }
    
    try {
      const res = await cartService.updateItem(productId, { quantity });
      if (res.success) {
        setItems(res.data.items);
      }
    } catch (error) {
      addToast({ type: 'error', message: 'Failed to update quantity' });
    }
  };

  const handleRemoveItem = async (productId: string) => {
    if (!isAuthenticated) {
      removeItem(productId);
      return;
    }
    
    try {
      const res = await cartService.removeItem(productId);
      if (res.success) {
        setItems(res.data.items);
        addToast({ type: 'success', message: 'Item removed from cart' });
      }
    } catch (error) {
      addToast({ type: 'error', message: 'Failed to remove item' });
    }
  };

  const subtotal = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const shipping = subtotal >= 200 ? 0 : 20;
  const total = subtotal + shipping;
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-secondary-900 mb-8">Shopping Cart ({totalItems})</h1>
        
        {items.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingBag className="h-16 w-16 text-secondary-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-secondary-900 mb-2">Your cart is empty</h2>
            <p className="text-secondary-500 mb-6">Looks like you haven't added anything to your cart yet.</p>
            <Link to="/shop">
              <Button>Continue Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemove={handleRemoveItem}
                />
              ))}
              
              <div className="flex justify-between items-center pt-4">
                <Link to="/shop" className="text-primary-600 hover:text-primary-700 font-medium">
                  Continue Shopping
                </Link>
                <button
                  onClick={() => {
                    clearCart();
                    addToast({ type: 'info', message: 'Cart cleared' });
                  }}
                  className="text-red-600 hover:text-red-700 text-sm"
                >
                  Clear Cart
                </button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <OrderSummary
                subtotal={subtotal}
                shipping={shipping}
                total={total}
                itemCount={totalItems}
                onCheckout={() => navigate('/checkout')}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;