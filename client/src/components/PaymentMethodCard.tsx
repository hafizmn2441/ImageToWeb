import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";

interface PaymentMethodCardProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  selected?: boolean;
  onClick: () => void;
}

export default function PaymentMethodCard({
  title,
  subtitle,
  icon,
  selected,
  onClick,
}: PaymentMethodCardProps) {
  return (
    <Card
      className={`p-6 cursor-pointer transition-all hover-elevate active-elevate-2 ${
        selected ? 'border-primary border-2' : ''
      }`}
      onClick={onClick}
      data-testid={`card-payment-${title.toLowerCase().replace(/\s/g, '-')}`}
    >
      <div className="flex items-center gap-4">
        <div className="flex-shrink-0 w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
          {icon}
        </div>
        
        <div className="flex-1">
          <h3 className="font-semibold text-lg">{title}</h3>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
        
        {selected && (
          <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <Check className="h-5 w-5 text-primary-foreground" />
          </div>
        )}
      </div>
    </Card>
  );
}
