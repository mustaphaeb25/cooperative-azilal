import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Package } from 'lucide-react';
import { ordersService } from '@/services/orders.service';
import type { Order, OrderStatus } from '@/types/order.types';
import { formatPrice, formatDate } from '@/utils/formatPrice';
import { getImageUrl } from '@/utils/getImageUrl';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { Spinner } from '@/components/ui/Spinner';
import { ORDER_STATUS_LABELS } from '@/utils/constants';

export function OrderDetail() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await ordersService.getOrderById(id!);
        if (res.success) {
          setOrder(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch order:', error);
      } finally {
        setIsLoading(false);
      }
    };
    if (id) fetchOrder();
  }, [id]);

  const getStatusBadge = (status: OrderStatus) => {
    const variants: Record<OrderStatus, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
      PENDING: 'warning',
      PROCESSING: 'info',
      SHIPPED: 'info',
      DELIVERED: 'success',
      CANCELLED: 'danger',
    };
    return <Badge variant={variants[status]}>{ORDER_STATUS_LABELS[status]}</Badge>;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-secondary-500 mb-4">Order not found</p>
          <Link to="/my-orders" className="text-primary-500 hover:underline">
            Go back to My Orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link to="/my-orders" className="inline-flex items-center text-primary-500 hover:underline mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to My Orders
        </Link>

        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-secondary-900">
            Order #{order.id.slice(-8).toUpperCase()}
          </h1>
          {getStatusBadge(order.status)}
        </div>

        <div className="grid gap-6">
          {/* Shipping Info */}
          <Card className="p-6">
            <h2 className="font-semibold text-secondary-900 mb-4">Shipping Information</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-secondary-500">Address</p>
                <p className="text-secondary-900">{order.shippingAddress || 'N/A'}</p>
              </div>
              <div>
                <p className="text-secondary-500">City</p>
                <p className="text-secondary-900">{order.city || 'N/A'}</p>
              </div>
              <div>
                <p className="text-secondary-500">Phone</p>
                <p className="text-secondary-900">{order.phoneNumber || 'N/A'}</p>
              </div>
              <div>
                <p className="text-secondary-500">Payment Method</p>
                <p className="text-secondary-900 capitalize">{order.paymentMethod || 'N/A'}</p>
              </div>
            </div>
          </Card>

          {/* Order Items */}
          <Card className="p-6">
            <h2 className="font-semibold text-secondary-900 mb-4">Order Items</h2>
            <div className="space-y-4">
              {(order.items || []).map((item) => (
                <div key={item.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                  <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                    {item.product?.image ? (
                      <img 
                        src={getImageUrl(item.product?.image)} 
                        alt={item.product?.name} 
                        className="w-full h-full object-cover" 
                      />
                    ) : (
                      <Package className="h-8 w-8 text-gray-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-secondary-900">{item.product?.name || 'Product'}</p>
                    <p className="text-sm text-secondary-500">Qty: {item.quantity} × {formatPrice(item.price)}</p>
                  </div>
                  <p className="font-semibold text-primary-600">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          {/* Order Summary */}
          <Card className="p-6">
            <h2 className="font-semibold text-secondary-900 mb-4">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-secondary-500">Order Date</span>
                <span className="text-secondary-900">{formatDate(order.createdAt)}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold pt-2 border-t">
                <span>Total</span>
                <span className="text-primary-600">{formatPrice(order.totalAmount)}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default OrderDetail;