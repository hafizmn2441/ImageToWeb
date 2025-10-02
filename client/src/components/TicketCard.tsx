import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Minus, Plus } from "lucide-react";

interface TicketCardProps {
  title: string;
  subtitle?: string;
  price: number;
  icon?: string;
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

export default function TicketCard({
  title,
  subtitle,
  price,
  icon,
  quantity,
  onIncrease,
  onDecrease,
}: TicketCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-4">
        <div className="flex-shrink-0 w-16 h-16 bg-muted rounded-lg flex items-center justify-center text-3xl">
          {icon || '🎫'}
        </div>
        
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-primary" data-testid={`text-ticket-${title.toLowerCase().replace(/\s/g, '-')}`}>
            {title}
          </h3>
          {subtitle && (
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          )}
          <p className="font-semibold text-primary mt-1" data-testid={`text-price-${title.toLowerCase().replace(/\s/g, '-')}`}>
            RM {price} per pax
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button
            size="icon"
            variant="destructive"
            className="rounded-full h-10 w-10"
            onClick={onDecrease}
            disabled={quantity === 0}
            data-testid={`button-decrease-${title.toLowerCase().replace(/\s/g, '-')}`}
          >
            <Minus className="h-4 w-4" />
          </Button>
          
          <div className="w-12 h-10 bg-muted rounded-md flex items-center justify-center font-semibold" data-testid={`text-quantity-${title.toLowerCase().replace(/\s/g, '-')}`}>
            {quantity}
          </div>
          
          <Button
            size="icon"
            variant="default"
            className="bg-primary text-primary-foreground rounded-full h-10 w-10"
            onClick={onIncrease}
            data-testid={`button-increase-${title.toLowerCase().replace(/\s/g, '-')}`}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
