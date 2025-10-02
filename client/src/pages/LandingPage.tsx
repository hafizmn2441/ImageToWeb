import { Button } from "@/components/ui/button";
import LanguageSelector from "@/components/LanguageSelector";
import { useLocation } from "wouter";

export default function LandingPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header with Logo */}
      <header className="bg-primary text-primary-foreground p-4">
        <div className="text-center">
          <div className="inline-block bg-black text-white px-8 py-3 text-2xl font-bold">
            LOGO
          </div>
        </div>
      </header>

      {/* Video Advertisement Section */}
      <div className="bg-black text-white flex items-center justify-center py-20">
        <h2 className="text-3xl font-semibold">Video advisement</h2>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-background p-6 flex flex-col items-center justify-center max-w-md mx-auto w-full">
        {/* Language Selector */}
        <div className="mb-8">
          <LanguageSelector />
        </div>

        {/* Welcome Text */}
        <h1 className="text-5xl font-bold text-primary text-center mb-2">
          Welcome to
        </h1>
        <h2 className="text-5xl font-bold text-primary text-center mb-8">
          Ladang X
        </h2>

        {/* Buy Ticket Button */}
        <Button
          size="lg"
          className="w-full max-w-sm bg-primary text-primary-foreground text-xl py-8 rounded-3xl mb-4"
          onClick={() => {
            console.log('Buy Ticket clicked');
            setLocation('/tickets');
          }}
          data-testid="button-buy-ticket"
        >
          Buy Ticket
        </Button>

        {/* FAQ Button */}
        <Button
          size="lg"
          variant="default"
          className="w-full max-w-sm bg-accent text-accent-foreground text-xl py-8 rounded-3xl"
          onClick={() => {
            console.log('FAQ clicked');
            setLocation('/faq');
          }}
          data-testid="button-faq"
        >
          FAQ
        </Button>

        {/* Helper Text */}
        <p className="text-center text-muted-foreground mt-6 max-w-sm">
          Touch the buttons above to get started or learn more about the park
        </p>
      </div>
    </div>
  );
}
