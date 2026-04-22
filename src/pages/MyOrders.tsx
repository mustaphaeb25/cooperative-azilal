import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Package, ChevronRight, ChevronDown } from 'lucide-react';
import { ordersService } from '@/services/orders.service';
import type { Order, OrderStatus } from '@/types/order.types';
import { formatPrice, formatDate } from '@/utils/formatPrice';
import { getImageUrl } from '@/utils/getImageUrl';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { Spinner } from '@/components/ui/Spinner';
import { ORDER_STATUS_LABELS } from '@/utils/constants';

export function MyOrders() {
  const { t } = useTranslation();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await ordersService.getOrders();
        if (res.success) {
          const ordersData = res.data?.data || res.data || [];
          setOrders(Array.isArray(ordersData) ? ordersData : []);
        }
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchOrders();
  }, []);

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

  const toggleOrder = (orderId: string) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-secondary-900 mb-8">My Orders</h1>

        {orders.length === 0 ? (
          <div className="text-center py-16">
            <Package className="h-16 w-16 text-secondary-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-secondary-900 mb-2">No orders yet</h2>
            <p className="text-secondary-500 mb-6">Start shopping to see your orders here.</p>
            <Link to="/shop">
              <button className="px-4 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors">
                Browse Products
              </button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <Card key={order.id} className="overflow-hidden">
                <div 
                  className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => toggleOrder(order.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <p className="font-semibold text-secondary-900">
                          Order #{order.id.slice(-8).toUpperCase()}
                        </p>
                        {getStatusBadge(order.status)}
                      </div>
                      <p className="text-sm text-secondary-500">
                        {formatDate(order.createdAt)} • {(order.items || []).length} items
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-semibold text-primary-600">
                          {formatPrice(order.totalAmount)}
                        </p>
                      </div>
                      {expandedOrderId === order.id ? (
                        <ChevronDown className="h-5 w-5 text-secondary-400" />
                      ) : (
                        <ChevronRight className="h-5 w-5 text-secondary-400" />
                      )}
                    </div>
                  </div>
                </div>

                {expandedOrderId === order.id && (
                  <div className="border-t bg-gray-50 p-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                      <div>
                        <p className="text-secondary-500">Shipping Address</p>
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
                    <div className="space-y-3">
                      <h4 className="font-semibold text-secondary-900">Order Items</h4>
                      {(order.items || []).map((item) => (
                        <div key={item.id} className="flex items-center gap-4 p-3 bg-white rounded-lg">
                          <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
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
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyOrders;