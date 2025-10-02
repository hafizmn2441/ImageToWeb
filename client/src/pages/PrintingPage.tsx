import { useEffect } from "react";
import { useLocation } from "wouter";
import { Printer } from "lucide-react";

export default function PrintingPage() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Simulate printing for 3 seconds
    const timer = setTimeout(() => {
      setLocation('/success');
    }, 3000);

    return () => clearTimeout(timer);
  }, [setLocation]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="text-center max-w-md">
        <div className="inline-block p-8 bg-accent/10 rounded-full mb-8">
          <Printer className="h-24 w-24 text-accent" />
        </div>

        <h1 className="text-4xl font-bold text-accent mb-4">
          Printing Tickets
        </h1>

        <p className="text-muted-foreground mb-8">
          Please wait while we print your tickets and receipt ...
        </p>

        <div className="bg-muted/30 rounded-lg p-6">
          <p className="font-semibold text-lg mb-2">
            Printing {'{2}'} QR Tickets + {'{1}'} Receipt
          </p>
          <p className="text-sm text-muted-foreground">
            Please do not leave the kiosk until printing is complete
          </p>
        </div>
      </div>
    </div>
  );
}
