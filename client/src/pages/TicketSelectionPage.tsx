import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import TicketCard from "@/components/TicketCard";
import StepIndicator from "@/components/StepIndicator";
import { ShoppingCart, ArrowRight } from "lucide-react";

export default function TicketSelectionPage() {
  const [, setLocation] = useLocation();
  const [adultQty, setAdultQty] = useState(1);
  const [childQty, setChildQty] = useState(1);
  const [feedQty, setFeedQty] = useState(1);

  const total = (adultQty * 50) + (childQty * 30) + (feedQty * 10);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5">
      <Header
        showBack
        showCancel
        onBack={() => setLocation('/')}
        onCancel={() => setLocation('/')}
      />

      <StepIndicator
        steps={['Select', 'Review', 'Pay', 'Ticket']}
        currentStep={0}
      />

      <div className="max-w-2xl mx-auto p-6 pb-32">
        <div className="text-center mb-8">
          <div className="inline-block bg-primary/10 rounded-full p-4 mb-4">
            <ShoppingCart className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-primary mb-2">
            Select Tickets & Animal Feed
          </h1>
          <p className="text-muted-foreground text-lg">
            Choose your tickets and optional animal feed
          </p>
        </div>

        <div className="space-y-4 mb-8">
          <TicketCard
            title="Adult Tickets"
            subtitle="Ages 13 and up"
            price={50}
            icon="👨‍👩‍👧"
            quantity={adultQty}
            onIncrease={() => setAdultQty(q => q + 1)}
            onDecrease={() => setAdultQty(q => Math.max(0, q - 1))}
          />

          <TicketCard
            title="Child Tickets"
            subtitle="Ages 3-12"
            price={30}
            icon="👶"
            quantity={childQty}
            onIncrease={() => setChildQty(q => q + 1)}
            onDecrease={() => setChildQty(q => Math.max(0, q - 1))}
          />

          <TicketCard
            title="Animal Feed"
            subtitle="Feed the friendly farm animals"
            price={10}
            icon="🥕"
            quantity={feedQty}
            onIncrease={() => setFeedQty(q => q + 1)}
            onDecrease={() => setFeedQty(q => Math.max(0, q - 1))}
          />
        </div>

        <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-6 border-2 border-primary/20 shadow-lg">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-primary" />
            Your Cart
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold">{adultQty}</span>
                </div>
                <span>Adult</span>
              </div>
              <span className="font-semibold text-lg">RM {adultQty * 50}</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold">{childQty}</span>
                </div>
                <span>Child</span>
              </div>
              <span className="font-semibold text-lg">RM {childQty * 30}</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold">{feedQty}</span>
                </div>
                <span>Animal Feed</span>
              </div>
              <span className="font-semibold text-lg">RM {feedQty * 10}</span>
            </div>

            <div className="border-t-2 border-primary/20 pt-4 mt-4 flex justify-between items-center">
              <span className="text-2xl font-bold">Total:</span>
              <span className="text-3xl font-bold text-primary" data-testid="text-cart-total">RM{total}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background to-transparent">
        <Button
          size="lg"
          className="w-full max-w-2xl mx-auto bg-gradient-to-r from-primary to-primary/90 text-primary-foreground text-xl py-8 rounded-3xl block shadow-2xl group"
          onClick={() => {
            console.log('Continue to Review');
            setLocation('/review');
          }}
          data-testid="button-continue-review"
        >
          Continue To Review
          <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </div>
  );
}
