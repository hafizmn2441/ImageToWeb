import { QRCodeSVG } from 'qrcode.react';
import { Card } from "@/components/ui/card";

interface QRCodeDisplayProps {
  value: string;
  size?: number;
  title?: string;
}

export default function QRCodeDisplay({ value, size = 256, title }: QRCodeDisplayProps) {
  return (
    <Card className="p-6 flex flex-col items-center">
      {title && (
        <h3 className="font-semibold text-lg mb-4">{title}</h3>
      )}
      <div className="bg-white p-4 rounded-lg">
        <QRCodeSVG value={value} size={size} />
      </div>
    </Card>
  );
}
