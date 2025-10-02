import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import TicketCard from "@/components/TicketCard";

export default function TicketSelectionPage() {
  const [, setLocation] = useLocation();
  const [adultQty, setAdultQty] = useState(1);
  const [childQty, setChildQty] = useState(1);
  const [feedQty, setFeedQty] = useState(1);

  const total = (adultQty * 50) + (childQty * 30) + (feedQty * 10);

  return (
    <div className="min-h-screen bg-background">
      <Header
        showBack
        showCancel
        onBack={() => setLocation('/')}
        onCancel={() => setLocation('/')}
      />

      <div className="max-w-2xl mx-auto p-6 pb-32">
        <h1 className="text-3xl font-bold text-primary mb-2">
          Select Tickets & Animal Feed
        </h1>
        <p className="text-muted-foreground mb-8">
          Choose your tickets and optional animal feed
        </p>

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

        <div className="bg-muted/30 rounded-lg p-6 space-y-2">
          <div className="flex justify-between">
            <span>{adultQty} Adult</span>
            <span className="font-semibold">RM {adultQty * 50}</span>
          </div>
          <div className="flex justify-between">
            <span>{childQty} Child</span>
            <span className="font-semibold">RM {childQty * 30}</span>
          </div>
          <div className="flex justify-between">
            <span>{feedQty} Animal Feed</span>
            <span className="font-semibold">RM {feedQty * 10}</span>
          </div>

          <div className="border-t pt-3 mt-3 flex justify-between text-xl font-bold">
            <span>Total:</span>
            <span className="text-primary" data-testid="text-cart-total">RM{total}</span>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-background border-t">
        <Button
          size="lg"
          className="w-full max-w-2xl mx-auto bg-primary text-primary-foreground text-xl py-8 rounded-3xl block"
          onClick={() => {
            console.log('Continue to Review');
            setLocation('/review');
          }}
          data-testid="button-continue-review"
        >
          Continue To Review
        </Button>
      </div>
    </div>
  );
}
