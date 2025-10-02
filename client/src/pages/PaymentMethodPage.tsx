import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import StepIndicator from "@/components/StepIndicator";
import PaymentMethodCard from "@/components/PaymentMethodCard";
import { CreditCard, Smartphone, ArrowRight, Wallet } from "lucide-react";

export default function PaymentMethodPage() {
  const [, setLocation] = useLocation();
  const [selectedMethod, setSelectedMethod] = useState<string>('');

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5 pb-32">
      <Header
        showBack
        showCancel
        onBack={() => setLocation('/review')}
        onCancel={() => setLocation('/')}
      />

      <StepIndicator
        steps={['Select', 'Review', 'Pay', 'Ticket']}
        currentStep={2}
      />

      <div className="max-w-2xl mx-auto p-6">
        <div className="text-center mb-8">
          <div className="inline-block bg-primary/10 rounded-full p-4 mb-4">
            <Wallet className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-primary mb-2">
            Choose Payment Method
          </h1>
          <p className="text-muted-foreground text-lg">
            Select how you'd like to pay for your visit
          </p>
        </div>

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

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background to-transparent">
        <Button
          size="lg"
          className="w-full max-w-2xl mx-auto bg-gradient-to-r from-primary to-primary/90 text-primary-foreground text-xl py-8 rounded-3xl block shadow-2xl group disabled:opacity-50"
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
          <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </div>
  );
}
