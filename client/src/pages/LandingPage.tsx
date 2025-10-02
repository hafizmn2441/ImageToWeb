import { Button } from "@/components/ui/button";
import LanguageSelector from "@/components/LanguageSelector";
import { useLocation } from "wouter";
import { Ticket, HelpCircle, ArrowRight, MapPin } from "lucide-react";

export default function LandingPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header with Logo */}
      <header className="bg-gradient-to-r from-primary via-primary to-accent text-primary-foreground p-4 shadow-lg">
        <div className="text-center flex items-center justify-center gap-3">
          <MapPin className="h-8 w-8" />
          <div className="bg-black text-white px-8 py-3 text-2xl font-bold rounded-lg">
            LOGO
          </div>
        </div>
      </header>

      {/* Video Advertisement Section */}
      <div className="bg-gradient-to-br from-black via-gray-900 to-black text-white flex items-center justify-center py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utb3BhY2l0eT0iLjA1Ii8+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        <div className="relative z-10 text-center">
          <div className="text-6xl mb-4">🎬</div>
          <h2 className="text-3xl font-semibold">Video advisement</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-gradient-to-b from-background to-primary/5 p-6 flex flex-col items-center justify-center max-w-md mx-auto w-full">
        {/* Language Selector */}
        <div className="mb-8">
          <p className="text-center text-muted-foreground mb-4 text-sm font-medium">Select Your Language</p>
          <LanguageSelector />
        </div>

        {/* Welcome Text with Icon */}
        <div className="text-center mb-8">
          <div className="inline-block bg-primary/10 rounded-full p-4 mb-4">
            <MapPin className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-5xl font-bold text-primary mb-2">
            Welcome to
          </h1>
          <h2 className="text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Ladang X
          </h2>
        </div>

        {/* Buy Ticket Button */}
        <Button
          size="lg"
          className="w-full max-w-sm bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground text-xl py-8 rounded-3xl mb-4 shadow-xl hover:shadow-2xl transition-all group"
          onClick={() => {
            console.log('Buy Ticket clicked');
            setLocation('/tickets');
          }}
          data-testid="button-buy-ticket"
        >
          <Ticket className="mr-3 h-6 w-6" />
          Buy Ticket
          <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
        </Button>

        {/* FAQ Button */}
        <Button
          size="lg"
          variant="default"
          className="w-full max-w-sm bg-gradient-to-r from-accent to-accent/90 hover:from-accent/90 hover:to-accent text-accent-foreground text-xl py-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all group"
          onClick={() => {
            console.log('FAQ clicked');
            setLocation('/faq');
          }}
          data-testid="button-faq"
        >
          <HelpCircle className="mr-3 h-6 w-6" />
          FAQ
          <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
        </Button>

        {/* Helper Text with Icon */}
        <div className="mt-8 text-center max-w-sm bg-muted/30 rounded-2xl p-4">
          <p className="text-muted-foreground text-sm leading-relaxed">
            👆 Touch the buttons above to get started or learn more about the park
          </p>
        </div>
      </div>
    </div>
  );
}
