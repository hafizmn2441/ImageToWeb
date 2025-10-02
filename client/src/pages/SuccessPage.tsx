import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { CheckCircle, Printer, Users, Scan } from "lucide-react";
import CountdownTimer from "@/components/CountdownTimer";

export default function SuccessPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background pb-32">
      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-primary mb-2 text-center">
          Thank You!
        </h1>
        <p className="text-primary mb-8 text-center text-xl">
          Enjoy Your Visit to Ladang X
        </p>

        <Card className="p-8 bg-primary/5 mb-8">
          <div className="flex items-center justify-center mb-4">
            <CheckCircle className="h-20 w-20 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-center text-primary">
            Transaction Complete
          </h2>
        </Card>

        <h3 className="text-2xl font-bold text-accent text-center mb-6">
          NEXT STEPS
        </h3>

        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-accent/40 via-accent/60 to-accent/80 -translate-x-1/2" />
            <div className="relative space-y-6">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 bg-accent rounded-full animate-pulse" />
                <div className="h-1 w-16 bg-accent/40 rounded-full" />
              </div>
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                <div className="h-1 w-16 bg-accent/60 rounded-full" />
              </div>
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
                <div className="h-1 w-16 bg-accent/80 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          <Card className="p-6 bg-accent/5">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center">
                <Printer className="h-8 w-8 text-accent" />
              </div>
              <div>
                <h4 className="font-semibold text-accent text-lg mb-1">
                  STEP 1: COLLECT TICKET
                </h4>
                <p className="text-muted-foreground">
                  Collect your printed ticket from below
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-accent/5">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center">
                <Users className="h-8 w-8 text-accent" />
              </div>
              <div>
                <h4 className="font-semibold text-accent text-lg mb-1">
                  STEP 2: GO TO ENTRANCE
                </h4>
                <p className="text-muted-foreground">
                  Head to the entrance turnstile
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-accent/5">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center">
                <Scan className="h-8 w-8 text-accent" />
              </div>
              <div>
                <h4 className="font-semibold text-accent text-lg mb-1">
                  STEP 3: SCAN QR CODE
                </h4>
                <p className="text-muted-foreground">
                  Scan each QR code to enter
                </p>
              </div>
            </div>
          </Card>
        </div>

        <Card className="p-6 bg-muted/30">
          <p className="text-center text-muted-foreground mb-4">
            This kiosk will return to start screen in <span className="font-bold text-destructive">30</span> seconds
          </p>
        </Card>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-background border-t">
        <Button
          size="lg"
          className="w-full max-w-2xl mx-auto bg-primary text-primary-foreground text-xl py-8 rounded-3xl block"
          onClick={() => {
            console.log('Start new transaction');
            setLocation('/');
          }}
          data-testid="button-new-transaction"
        >
          Start New Transaction
        </Button>
      </div>
    </div>
  );
}
