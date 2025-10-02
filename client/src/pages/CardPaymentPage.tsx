import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import CountdownTimer from "@/components/CountdownTimer";

export default function CardPaymentPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background pb-32">
      <Header
        showBack
        showCancel
        onBack={() => setLocation('/payment-method')}
        onCancel={() => setLocation('/')}
      />

      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-primary mb-2">
          Credit & Debit Card Payment
        </h1>
        <p className="text-muted-foreground mb-8">
          Tap the 'Start' button to begin payment.
        </p>

        <Card className="p-6 bg-primary/5 mb-8">
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-primary">Amount</span>
            <span className="text-3xl font-bold text-primary" data-testid="text-card-amount">RM97.20</span>
          </div>
        </Card>

        <Card className="p-12 flex items-center justify-center bg-muted/30 mb-8">
          <div className="text-center">
            <div className="text-8xl mb-4">💳</div>
            <p className="text-muted-foreground">Card Terminal</p>
          </div>
        </Card>

        <Card className="p-6 bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900">
          <p className="text-center text-amber-800 dark:text-amber-300 mb-4">
            Transaction will time out in
          </p>
          <CountdownTimer seconds={60} onComplete={() => console.log('Timeout')} />
        </Card>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-background border-t">
        <Button
          size="lg"
          className="w-full max-w-2xl mx-auto bg-primary text-primary-foreground text-xl py-8 rounded-3xl block"
          onClick={() => {
            console.log('Start payment');
            setLocation('/processing');
          }}
          data-testid="button-start-payment"
        >
          Start
        </Button>
      </div>
    </div>
  );
}
