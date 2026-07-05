const steps = ['Information', 'Payment', 'Review', 'Confirmation'];

export default function CheckoutStepper({ currentStep }) {
  return (
    <ol className="checkout-stepper" aria-label="Checkout progress">
      {steps.map((label, index) => {
        const stepNumber = index + 1;
        const status =
          stepNumber < currentStep ? 'complete' : stepNumber === currentStep ? 'current' : 'upcoming';

        return (
          <li className={`checkout-step checkout-step--${status}`} key={label}>
            <span>{stepNumber < currentStep ? '✓' : stepNumber}</span>
            <div>
              <small>{status === 'complete' ? 'Completed' : `Step ${stepNumber}`}</small>
              <strong>{label}</strong>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
