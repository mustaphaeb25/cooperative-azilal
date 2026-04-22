import { formatPrice } from '@/utils/formatPrice';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { cn } from '@/utils/cn';

interface OrderSummaryProps {
  subtotal: number;
  shipping?: number;
  tax?: number;
  total: number;
  itemCount: number;
  onCheckout?: () => void;
  isLoading?: boolean;
  className?: string;
}

export function OrderSummary({
  subtotal,
  shipping = 0,
  tax = 0,
  total,
  itemCount,
  onCheckout,
  isLoading = false,
  className,
}: OrderSummaryProps) {
  return (
    <Card className={cn('sticky top-24', className)}>
      <h3 className="text-lg font-semibold text-secondary-900 mb-4">Order Summary</h3>
      
      <div className="space-y-3 text-sm">
        <div className="flex justify-between text-secondary-600">
          <span>Subtotal ({itemCount} items)</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        
        <div className="flex justify-between text-secondary-600">
          <span>Shipping</span>
          <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
        </div>
        
        {tax > 0 && (
          <div className="flex justify-between text-secondary-600">
            <span>Tax</span>
            <span>{formatPrice(tax)}</span>
          </div>
        )}
        
        <div className="border-t pt-3 mt-3">
          <div className="flex justify-between text-lg font-semibold text-secondary-900">
            <span>Total</span>
            <span className="text-primary-600">{formatPrice(total)}</span>
          </div>
        </div>
      </div>

      {onCheckout && (
        <Button
          onClick={onCheckout}
          isLoading={isLoading}
          className="w-full mt-4"
          size="lg"
        >
          Proceed to Checkout
        </Button>
      )}
    </Card>
  );
}

export default OrderSummary;