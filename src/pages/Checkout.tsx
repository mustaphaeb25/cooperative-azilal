import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ordersService } from '@/services/orders.service';
import { cartService } from '@/services/cart.service';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import { OrderSummary } from '@/components/features/OrderSummary';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import { Spinner } from '@/components/ui/Spinner';

const checkoutSchema = z.object({
  shippingAddress: z.string().min(10, 'Please enter a valid address'),
  city: z.string().min(2, 'Please enter a valid city'),
  phoneNumber: z.string().min(10, 'Please enter a valid phone number'),
  paymentMethod: z.enum(['cash', 'card', 'transfer']),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export function Checkout() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { user } = useAuthStore();
  const { items, setItems, getTotalPrice } = useCartStore();
  const { addToast } = useUIStore();
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingCart, setIsLoadingCart] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      shippingAddress: '',
      city: 'Azilal',
      phoneNumber: user?.phoneNumber || '',
      paymentMethod: 'cash',
    },
  });

  useEffect(() => {
    const fetchCart = async () => {
      setIsLoadingCart(true);
      try {
        const res = await cartService.getCart();
        if (res.success) {
          setItems(res.data.items);
        }
      } catch (error) {
        console.error('Failed to fetch cart:', error);
      } finally {
        setIsLoadingCart(false);
      }
    };
    fetchCart();
  }, [setItems]);

  const subtotal = getTotalPrice();
  const shipping = subtotal >= 200 ? 0 : 20;
  const total = subtotal + shipping;
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const onSubmit = async (data: CheckoutFormData) => {
    if (items.length === 0) {
      addToast({ type: 'error', message: 'Your cart is empty' });
      return;
    }

    setIsLoading(true);
    try {
      const orderItems = items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
      }));

      const res = await ordersService.createOrder({
        items: orderItems,
        shippingAddress: data.shippingAddress,
        city: data.city,
        phoneNumber: data.phoneNumber,
        paymentMethod: data.paymentMethod,
        shippingCost: shipping,
      });
      
      if (res.success) {
        setItems([]);
        navigate('/order-success', { state: { order: res.data } });
      }
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      addToast({ 
        type: 'error', 
        message: err.response?.data?.message || 'Failed to create order' 
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoadingCart) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-secondary-500 mb-4">Your cart is empty</p>
          <Button onClick={() => navigate('/shop')}>Continue Shopping</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-secondary-900 mb-8">Checkout</h1>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="p-6">
                <h2 className="text-xl font-semibold text-secondary-900 mb-4">Shipping Information</h2>
                <div className="space-y-4">
                  <Input
                    label="Shipping Address"
                    placeholder="Enter your full address"
                    error={errors.shippingAddress?.message}
                    {...register('shippingAddress')}
                  />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="City"
                      placeholder="City"
                      error={errors.city?.message}
                      {...register('city')}
                    />
                    <Input
                      label="Phone Number"
                      type="tel"
                      placeholder="+212 612 345 678"
                      error={errors.phoneNumber?.message}
                      {...register('phoneNumber')}
                    />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="text-xl font-semibold text-secondary-900 mb-4">Payment Method</h2>
                <div className="space-y-3">
                  {[
                    { value: 'cash', label: 'Cash on Delivery', description: 'Pay when you receive your order' },
                    { value: 'card', label: 'Credit/Debit Card', description: 'Coming soon' },
                    { value: 'transfer', label: 'Bank Transfer', description: 'Coming soon' },
                  ].map((method) => (
                    <label
                      key={method.value}
                      className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${
                        method.value !== 'cash' 
                          ? 'opacity-60' 
                          : errors.paymentMethod 
                            ? 'border-red-300' 
                            : 'border-gray-200 hover:border-primary-300'
                      }`}
                    >
                      <input
                        type="radio"
                        value={method.value}
                        {...register('paymentMethod')}
                        onChange={(e) => {
                          if (e.target.value !== 'cash') {
                            addToast({ type: 'info', message: 'This payment method is coming soon! Cash on delivery is available.' });
                            e.target.value = 'cash';
                          }
                        }}
                        className="h-4 w-4 text-primary-500 border-gray-300 focus:ring-primary-500"
                      />
                      <div className="ml-3">
                        <p className="font-medium text-secondary-900">{method.label}</p>
                        <p className="text-sm text-secondary-500">{method.description}</p>
                      </div>
                    </label>
                  ))}
                  {errors.paymentMethod && (
                    <p className="mt-2 text-sm text-red-500">{errors.paymentMethod.message}</p>
                  )}
                </div>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <OrderSummary
                subtotal={subtotal}
                shipping={shipping}
                total={total}
                itemCount={totalItems}
                onCheckout={handleSubmit(onSubmit)}
                isLoading={isLoading}
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Checkout;