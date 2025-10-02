import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import QRCodeDisplay from "@/components/QRCodeDisplay";
import { AlertCircle, Receipt } from "lucide-react";

export default function TicketPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background pb-32">
      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-primary mb-2 text-center">
          Your QR Ticket
        </h1>
        <p className="text-muted-foreground mb-8 text-center">
          Each person need their own QR code to enter
        </p>

        {/* Tickets Section */}
        <Card className="p-6 mb-4 bg-primary/5">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">🎫</span>
            <h3 className="font-semibold text-primary">Tickets</h3>
          </div>

          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">No</th>
                <th className="text-left py-2">Item</th>
                <th className="text-left py-2">Quantity</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-2">1</td>
                <td className="py-2">Adult</td>
                <td className="py-2">1</td>
              </tr>
              <tr>
                <td className="py-2">2</td>
                <td className="py-2">Child</td>
                <td className="py-2">1</td>
              </tr>
            </tbody>
          </table>

          <p className="text-sm text-primary font-semibold mt-4">Present at the entrance turnstile</p>
        </Card>

        {/* Receipt Summary */}
        <Card className="p-6 mb-4 bg-muted/30">
          <div className="flex items-center gap-3 mb-4">
            <Receipt className="h-6 w-6 text-orange-600 dark:text-orange-400" />
            <h3 className="font-semibold text-orange-700 dark:text-orange-400">Receipt Summary</h3>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Transaction ID</span>
              <span className="font-medium" data-testid="text-transaction-id">TXN-001</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Date</span>
              <span className="font-medium">11-Nov-2025</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Tickets</span>
              <span className="font-medium">2</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tax (8%)</span>
              <span className="font-medium">RM7.20</span>
            </div>
            <div className="flex justify-between text-base font-bold pt-2 border-t">
              <span>Amount Paid</span>
              <span className="text-primary">RM97.20</span>
            </div>
          </div>
        </Card>

        {/* QR Code */}
        <div className="mb-6">
          <QRCodeDisplay value="TXN-001-LADANGX-ENTRY" size={300} />
        </div>

        {/* Important Information */}
        <Card className="p-6 bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-6 w-6 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-amber-800 dark:text-amber-400 mb-3">Important Information</h3>
              <ol className="space-y-2 text-sm text-amber-700 dark:text-amber-300">
                <li><strong>1-</strong> Each person must have their own QR to enter</li>
                <li><strong>2-</strong> Scan your QR at the entrance turnstile</li>
                <li><strong>3-</strong> Each QR code works only once</li>
                <li><strong>4-</strong> Keep your receipt for your records</li>
                <li><strong>5-</strong> Lost tickets cannot be replaced</li>
              </ol>
            </div>
          </div>
        </Card>

        <Button
          size="lg"
          variant="default"
          className="w-full bg-accent text-accent-foreground text-xl py-8 rounded-3xl"
          onClick={() => {
            console.log('Print ticket');
            setLocation('/printing');
          }}
          data-testid="button-print-ticket"
        >
          Print Ticket & Receipt
        </Button>
      </div>
    </div>
  );
}
