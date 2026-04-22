import { useEffect, useState } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';
import type { Order } from '@/types/order.types';
import { formatPrice } from '@/utils/formatPrice';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export function OrderSuccess() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const location = useLocation();
  const [order, setOrder] = useState<Order | null>(location.state?.order || null);
  const [isLoading, setIsLoading] = useState(!order && !!id);

  useEffect(() => {
    if (!order && id) {
      import('@/services/orders.service').then(({ ordersService }) => {
        ordersService.getOrderById(id).then((res) => {
          if (res.success) setOrder(res.data);
        }).finally(() => setIsLoading(false));
      });
    }
  }, [id, order]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-10 w-10 text-green-500" />
        </div>
        
        <h1 className="text-3xl font-bold text-secondary-900 mb-4">Order Placed Successfully!</h1>
        <p className="text-secondary-600 mb-8">
          Thank you for your order. We've received your request and will process it soon.
        </p>

        {order && (
          <Card className="text-left p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Package className="h-5 w-5 text-primary-500" />
              <h2 className="font-semibold text-secondary-900">Order Details</h2>
            </div>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-secondary-600">Order ID</span>
                <span className="font-medium">#{order.id.slice(-8).toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary-600">Total Amount</span>
                <span className="font-medium text-primary-600">{formatPrice(order.totalAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary-600">Items</span>
                <span className="font-medium">{(order.items || []).length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary-600">Status</span>
                <span className="font-medium capitalize">{order.status.toLowerCase()}</span>
              </div>
            </div>
          </Card>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/my-orders">
            <Button variant="outline">
              View My Orders
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link to="/shop">
            <Button>
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;