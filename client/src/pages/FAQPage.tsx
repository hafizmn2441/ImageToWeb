import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Phone, Mail, Printer, Users, Utensils } from "lucide-react";
import { useLocation } from "wouter";
import Header from "@/components/Header";

export default function FAQPage() {
  const [, setLocation] = useLocation();

  const faqs = [
    {
      icon: <Printer className="h-12 w-12 text-accent" />,
      question: "What are your operating hours?",
      answer: "We're open daily from 9:00 AM to 6:00 PM. Last entry is at 5:00 PM.",
    },
    {
      icon: <Utensils className="h-12 w-12 text-accent" />,
      question: "Are food and drinks available?",
      answer: "Head to the entrance turnstile",
    },
    {
      icon: <Users className="h-12 w-12 text-accent" />,
      question: "Can I book group visits?",
      answer: "Absolutely! We offer special rates for schools and organizations.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header showBack onBack={() => setLocation('/')} />

      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-primary mb-2">
          Frequently Asked Questions
        </h1>
        <p className="text-muted-foreground mb-8">
          Everything you need to know about visiting Ladang X
        </p>

        <Accordion type="single" collapsible className="space-y-4 mb-8">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-none">
              <Card className="overflow-hidden">
                <AccordionTrigger className="px-6 py-4 hover:no-underline hover-elevate" data-testid={`button-faq-${index}`}>
                  <div className="flex items-center gap-4 text-left">
                    <div className="flex-shrink-0 w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center">
                      {faq.icon}
                    </div>
                    <h3 className="font-semibold text-lg text-primary">
                      {faq.question}
                    </h3>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4">
                  <p className="text-muted-foreground ml-20">{faq.answer}</p>
                </AccordionContent>
              </Card>
            </AccordionItem>
          ))}
        </Accordion>

        <Card className="p-6 border-accent/30">
          <h2 className="text-2xl font-bold text-accent mb-4">
            Need More Help?
          </h2>
          <p className="text-muted-foreground mb-6">
            Our friendly staff are always available to assist you during your visit.
          </p>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-accent" />
              <span data-testid="text-phone">+6012 8888 xxx</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-accent" />
              <span data-testid="text-email">abc@acb.gmail.com</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
