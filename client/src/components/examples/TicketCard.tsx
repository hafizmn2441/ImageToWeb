import TicketCard from '../TicketCard';
import { useState } from 'react';

export default function TicketCardExample() {
  const [quantity, setQuantity] = useState(1);
  
  return (
    <div className="p-4">
      <TicketCard
        title="Adult Tickets"
        subtitle="Ages 13 and up"
        price={50}
        icon="👨‍👩‍👧"
        quantity={quantity}
        onIncrease={() => setQuantity(q => q + 1)}
        onDecrease={() => setQuantity(q => Math.max(0, q - 1))}
      />
    </div>
  );
}
