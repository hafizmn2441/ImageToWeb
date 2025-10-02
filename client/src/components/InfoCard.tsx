import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface InfoCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  iconColor?: string;
}

export default function InfoCard({ icon: Icon, title, description, iconColor = "text-primary" }: InfoCardProps) {
  return (
    <Card className="p-6 hover-elevate transition-all">
      <div className="flex items-start gap-4">
        <div className={`flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center`}>
          <Icon className={`h-8 w-8 ${iconColor}`} />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-lg mb-2">{title}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
        </div>
      </div>
    </Card>
  );
}
