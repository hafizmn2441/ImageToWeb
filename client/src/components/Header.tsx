import { Button } from "@/components/ui/button";
import { ArrowLeft, X } from "lucide-react";

interface HeaderProps {
  showBack?: boolean;
  showCancel?: boolean;
  onBack?: () => void;
  onCancel?: () => void;
}

export default function Header({ showBack, showCancel, onBack, onCancel }: HeaderProps) {
  return (
    <div className="flex items-center justify-between p-4">
      {showBack ? (
        <Button
          variant="default"
          className="bg-primary text-primary-foreground rounded-full px-6"
          onClick={() => {
            console.log('Back clicked');
            onBack?.();
          }}
          data-testid="button-back"
        >
          <ArrowLeft className="mr-2 h-5 w-5" />
          Back
        </Button>
      ) : (
        <div />
      )}
      
      {showCancel && (
        <Button
          variant="destructive"
          className="rounded-full px-6"
          onClick={() => {
            console.log('Cancel clicked');
            onCancel?.();
          }}
          data-testid="button-cancel"
        >
          <X className="mr-2 h-5 w-5" />
          Cancel
        </Button>
      )}
    </div>
  );
}
