import StepIndicator from '../StepIndicator';

export default function StepIndicatorExample() {
  return (
    <div className="p-4">
      <StepIndicator
        steps={['Select', 'Review', 'Pay', 'Ticket']}
        currentStep={1}
      />
    </div>
  );
}
