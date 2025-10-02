import OrderSummary from '../OrderSummary';

export default function OrderSummaryExample() {
  const items = [
    { name: 'Adult', quantity: 1, price: 50 },
    { name: 'Child', quantity: 1, price: 30 },
    { name: 'Animal Feed', quantity: 1, price: 10 },
  ];
  
  return (
    <div className="p-4 max-w-md">
      <OrderSummary items={items} />
    </div>
  );
}
