import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import LandingPage from "@/pages/LandingPage";
import FAQPage from "@/pages/FAQPage";
import TicketSelectionPage from "@/pages/TicketSelectionPage";
import ReviewOrderPage from "@/pages/ReviewOrderPage";
import PaymentMethodPage from "@/pages/PaymentMethodPage";
import CardPaymentPage from "@/pages/CardPaymentPage";
import QRPaymentPage from "@/pages/QRPaymentPage";
import ProcessingPage from "@/pages/ProcessingPage";
import TicketPage from "@/pages/TicketPage";
import PrintingPage from "@/pages/PrintingPage";
import SuccessPage from "@/pages/SuccessPage";
import ErrorPage from "@/pages/ErrorPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/faq" component={FAQPage} />
      <Route path="/tickets" component={TicketSelectionPage} />
      <Route path="/review" component={ReviewOrderPage} />
      <Route path="/payment-method" component={PaymentMethodPage} />
      <Route path="/payment-card" component={CardPaymentPage} />
      <Route path="/payment-qr" component={QRPaymentPage} />
      <Route path="/processing" component={ProcessingPage} />
      <Route path="/ticket" component={TicketPage} />
      <Route path="/printing" component={PrintingPage} />
      <Route path="/success" component={SuccessPage} />
      <Route path="/error" component={ErrorPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
