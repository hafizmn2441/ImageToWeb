import ProcessingSpinner from "@/components/ProcessingSpinner";
import { useEffect } from "react";
import { useLocation } from "wouter";

export default function ProcessingPage() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Simulate processing for 3 seconds
    const timer = setTimeout(() => {
      setLocation('/ticket');
    }, 3000);

    return () => clearTimeout(timer);
  }, [setLocation]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="bg-black text-white flex items-center justify-center py-20">
        <h2 className="text-3xl font-semibold">Demo payment</h2>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <ProcessingSpinner />
        <h2 className="text-3xl font-bold text-primary mt-12">
          Processing Payment
        </h2>
      </div>
    </div>
  );
}
