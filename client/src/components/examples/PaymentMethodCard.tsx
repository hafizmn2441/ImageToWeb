import PaymentMethodCard from '../PaymentMethodCard';
import { CreditCard } from 'lucide-react';
import { useState } from 'react';

export default function PaymentMethodCardExample() {
  const [selected, setSelected] = useState(false);
  
  return (
    <div className="p-4 max-w-md">
      <PaymentMethodCard
        title="Credit/Debit Card"
        subtitle="Credit/Debit Card"
        icon={<CreditCard className="h-8 w-8 text-primary" />}
        selected={selected}
        onClick={() => setSelected(!selected)}
      />
    </div>
  );
}
