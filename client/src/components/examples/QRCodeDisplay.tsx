import QRCodeDisplay from '../QRCodeDisplay';

export default function QRCodeDisplayExample() {
  return (
    <div className="p-4 flex justify-center">
      <QRCodeDisplay value="TXN-001-LADANGX" title="Scan to Enter" />
    </div>
  );
}
