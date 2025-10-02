import { Card } from "@/components/ui/card";

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface OrderSummaryProps {
  items: OrderItem[];
  taxRate?: number;
}

export default function OrderSummary({ items, taxRate = 0.08 }: OrderSummaryProps) {
  const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  return (
    <Card className="p-6">
      <h3 className="font-semibold text-lg mb-4">Order Summary</h3>
      
      <div className="space-y-3">
        {items.filter(item => item.quantity > 0).map((item, index) => (
          <div key={index} className="flex justify-between">
            <span className="text-muted-foreground">
              {item.quantity} {item.name}
            </span>
            <span className="font-semibold" data-testid={`text-amount-${item.name.toLowerCase().replace(/\s/g, '-')}`}>
              RM {item.quantity * item.price}
            </span>
          </div>
        ))}
        
        <div className="border-t pt-3 mt-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span data-testid="text-subtotal">RM {subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm mt-2">
            <span className="text-muted-foreground">Tax ({(taxRate * 100).toFixed(0)}%)</span>
            <span data-testid="text-tax">RM {tax.toFixed(2)}</span>
          </div>
        </div>
        
        <div className="flex justify-between text-xl font-bold border-t pt-3">
          <span>Total:</span>
          <span className="text-primary" data-testid="text-total">RM{total.toFixed(2)}</span>
        </div>
      </div>
    </Card>
  );
}
