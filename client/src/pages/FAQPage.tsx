import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Phone, Mail, Clock, Users, Utensils, ChevronRight, HeadphonesIcon } from "lucide-react";
import { useLocation } from "wouter";
import Header from "@/components/Header";

export default function FAQPage() {
  const [, setLocation] = useLocation();

  const faqs = [
    {
      icon: <Clock className="h-10 w-10 text-accent" />,
      question: "What are your operating hours?",
      answer: "We're open daily from 9:00 AM to 6:00 PM. Last entry is at 5:00 PM.",
      bgColor: "bg-blue-50 dark:bg-blue-950/20",
    },
    {
      icon: <Utensils className="h-10 w-10 text-orange-600" />,
      question: "Are food and drinks available?",
      answer: "Head to the entrance turnstile",
      bgColor: "bg-orange-50 dark:bg-orange-950/20",
    },
    {
      icon: <Users className="h-10 w-10 text-purple-600" />,
      question: "Can I book group visits?",
      answer: "Absolutely! We offer special rates for schools and organizations.",
      bgColor: "bg-purple-50 dark:bg-purple-950/20",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5">
      <Header showBack onBack={() => setLocation('/')} />

      <div className="max-w-2xl mx-auto p-6">
        <div className="text-center mb-8">
          <div className="inline-block bg-accent/10 rounded-full p-4 mb-4">
            <HeadphonesIcon className="h-12 w-12 text-accent" />
          </div>
          <h1 className="text-4xl font-bold text-primary mb-2">
            Frequently Asked Questions
          </h1>
          <p className="text-muted-foreground text-lg">
            Everything you need to know about visiting Ladang X
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4 mb-8">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-none">
              <Card className={`overflow-hidden transition-all ${faq.bgColor}`}>
                <AccordionTrigger className="px-6 py-5 hover:no-underline hover-elevate group" data-testid={`button-faq-${index}`}>
                  <div className="flex items-center gap-4 text-left flex-1">
                    <div className="flex-shrink-0 w-16 h-16 bg-white dark:bg-gray-800 rounded-2xl shadow-md flex items-center justify-center">
                      {faq.icon}
                    </div>
                    <h3 className="font-bold text-lg flex-1">
                      {faq.question}
                    </h3>
                    <ChevronRight className="h-5 w-5 text-muted-foreground group-data-[state=open]:rotate-90 transition-transform" />
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-5">
                  <div className="ml-20 bg-white dark:bg-gray-800 rounded-lg p-4">
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                </AccordionContent>
              </Card>
            </AccordionItem>
          ))}
        </Accordion>

        <Card className="p-8 bg-gradient-to-br from-accent/10 to-primary/10 border-2 border-accent/30">
          <div className="text-center mb-6">
            <div className="inline-block bg-accent/20 rounded-full p-3 mb-4">
              <HeadphonesIcon className="h-10 w-10 text-accent" />
            </div>
            <h2 className="text-3xl font-bold text-accent mb-2">
              Need More Help?
            </h2>
            <p className="text-muted-foreground">
              Our friendly staff are always available to assist you during your visit.
            </p>
          </div>

          <div className="space-y-4">
            <Card className="p-4 hover-elevate transition-all">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <Phone className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Call Us</p>
                  <p className="font-semibold text-lg" data-testid="text-phone">+6012 8888 xxx</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-4 hover-elevate transition-all">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <Mail className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Email Us</p>
                  <p className="font-semibold text-lg" data-testid="text-email">abc@acb.gmail.com</p>
                </div>
              </div>
            </Card>
          </div>
        </Card>
      </div>
    </div>
  );
}
