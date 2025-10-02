import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import StepIndicator from "@/components/StepIndicator";
import { AlertCircle, Ticket, ShoppingCart, ArrowRight, Receipt } from "lucide-react";

export default function ReviewOrderPage() {
  const [, setLocation] = useLocation();

  // Mock data - TODO: replace with actual order data
  const ticketItems = [
    { no: 1, item: 'Adult', quantity: 1, amount: 'RM 50' },
    { no: 2, item: 'Child', quantity: 1, amount: 'RM 30' },
  ];

  const feedItems = [
    { no: 1, item: 'Animal Feed', quantity: 1, amount: 'RM 10' },
  ];

  const subtotal = 90;
  const tax = 7.2;
  const total = 97.2;

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5 pb-32">
      <Header
        showBack
        showCancel
        onBack={() => setLocation('/tickets')}
        onCancel={() => setLocation('/')}
      />

      <StepIndicator
        steps={['Select', 'Review', 'Pay', 'Ticket']}
        currentStep={1}
      />

      <div className="max-w-2xl mx-auto p-6">
        <div className="text-center mb-8">
          <div className="inline-block bg-primary/10 rounded-full p-4 mb-4">
            <Receipt className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-primary mb-2">
            Review Your Order
          </h1>
          <p className="text-muted-foreground text-lg">
            Please review your selection before payment
          </p>
        </div>

        {/* Tickets Section */}
        <Card className="p-6 mb-4 bg-primary/5">
          <div className="flex items-center gap-3 mb-4">
            <Ticket className="h-6 w-6 text-primary" />
            <h3 className="font-semibold text-primary">Tickets</h3>
          </div>

          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">No</th>
                <th className="text-left py-2">Item</th>
                <th className="text-left py-2">Quantity</th>
                <th className="text-right py-2">Amount</th>
              </tr>
            </thead>
            <tbody>
              {ticketItems.map((item) => (
                <tr key={item.no} className="border-b last:border-0">
                  <td className="py-2">{item.no}</td>
                  <td className="py-2">{item.item}</td>
                  <td className="py-2">{item.quantity}</td>
                  <td className="py-2 text-right">{item.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-between font-semibold mt-4 pt-4 border-t">
            <span>Tickets Subtotal</span>
            <span className="text-primary">RM80</span>
          </div>
        </Card>

        {/* Animal Feed Section */}
        <Card className="p-6 mb-4 bg-orange-50 dark:bg-orange-950/20">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">🥕</span>
            <h3 className="font-semibold text-orange-700 dark:text-orange-400">Animal Feed</h3>
          </div>

          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">No</th>
                <th className="text-left py-2">Item</th>
                <th className="text-left py-2">Quantity</th>
                <th className="text-right py-2">Amount</th>
              </tr>
            </thead>
            <tbody>
              {feedItems.map((item) => (
                <tr key={item.no} className="border-b last:border-0">
                  <td className="py-2">{item.no}</td>
                  <td className="py-2 text-orange-700 dark:text-orange-400">{item.item}</td>
                  <td className="py-2">{item.quantity}</td>
                  <td className="py-2 text-right">{item.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-between font-semibold mt-4 pt-4 border-t">
            <span>Feed Subtotal</span>
            <span className="text-orange-700 dark:text-orange-400">RM10</span>
          </div>
        </Card>

        {/* Order Summary */}
        <Card className="p-6 mb-4">
          <div className="flex items-center gap-3 mb-4">
            <ShoppingCart className="h-6 w-6 text-primary" />
            <h3 className="font-semibold text-primary">Order Summary</h3>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span data-testid="text-order-subtotal">RM {subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tax (8%)</span>
              <span data-testid="text-order-tax">RM {tax.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-xl font-bold pt-3 border-t">
              <span>Total</span>
              <span className="text-primary" data-testid="text-order-total">RM{total.toFixed(1)}</span>
            </div>
          </div>
        </Card>

        {/* Important Information */}
        <Card className="p-6 bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-6 w-6 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-amber-800 dark:text-amber-400 mb-3">Important Information</h3>
              <ol className="space-y-2 text-sm text-amber-700 dark:text-amber-300">
                <li><strong>1-</strong> Each ticket holder will receive a unique QR code for entry</li>
                <li><strong>2-</strong> QR codes must be scanned at the entrance turnstile</li>
                <li><strong>3-</strong> Keep your receipt for your records</li>
              </ol>
            </div>
          </div>
        </Card>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background to-transparent">
        <Button
          size="lg"
          className="w-full max-w-2xl mx-auto bg-gradient-to-r from-primary to-primary/90 text-primary-foreground text-xl py-8 rounded-3xl block shadow-2xl group"
          onClick={() => {
            console.log('Proceed to Payment');
            setLocation('/payment-method');
          }}
          data-testid="button-proceed-payment"
        >
          Proceed To Payment
          <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </div>
  );
}
