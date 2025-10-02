import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import PaymentMethodCard from "@/components/PaymentMethodCard";
import { CreditCard, Smartphone } from "lucide-react";

export default function PaymentMethodPage() {
  const [, setLocation] = useLocation();
  const [selectedMethod, setSelectedMethod] = useState<string>('');

  return (
    <div className="min-h-screen bg-background pb-32">
      <Header
        showBack
        showCancel
        onBack={() => setLocation('/review')}
        onCancel={() => setLocation('/')}
      />

      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-primary mb-2">
          Choose Payment Method
        </h1>
        <p className="text-muted-foreground mb-8">
          Select how you'd like to pay for your visit
        </p>

        <Card className="p-6 bg-primary/5 mb-8">
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-primary">Order Total</span>
            <span className="text-3xl font-bold text-primary" data-testid="text-payment-total">RM97.20</span>
          </div>
        </Card>

        <div className="space-y-4 mb-8">
          <PaymentMethodCard
            title="Credit/Debit Card"
            subtitle="Credit/Debit Card"
            icon={<CreditCard className="h-8 w-8 text-primary" />}
            selected={selectedMethod === 'card'}
            onClick={() => {
              console.log('Card payment selected');
              setSelectedMethod('card');
            }}
          />

          <PaymentMethodCard
            title="DuitNow"
            subtitle="Credit/Debit Card"
            icon={<Smartphone className="h-8 w-8 text-primary" />}
            selected={selectedMethod === 'duitnow'}
            onClick={() => {
              console.log('DuitNow selected');
              setSelectedMethod('duitnow');
            }}
          />
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-background border-t">
        <Button
          size="lg"
          className="w-full max-w-2xl mx-auto bg-primary text-primary-foreground text-xl py-8 rounded-3xl block"
          disabled={!selectedMethod}
          onClick={() => {
            console.log('Proceed to Payment');
            if (selectedMethod === 'card') {
              setLocation('/payment-card');
            } else {
              setLocation('/payment-qr');
            }
          }}
          data-testid="button-proceed-to-payment"
        >
          Proceed To Payment
        </Button>
      </div>
    </div>
  );
}
