import InfoCard from '../InfoCard';
import { Ticket } from 'lucide-react';

export default function InfoCardExample() {
  return (
    <div className="p-4">
      <InfoCard
        icon={Ticket}
        title="Get Your Tickets"
        description="Purchase tickets easily with our quick and secure payment system"
      />
    </div>
  );
}
