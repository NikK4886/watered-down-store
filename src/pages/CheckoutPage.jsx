import { useState } from 'react';
import CheckoutStepper from '../components/CheckoutStepper';
import { useStore } from '../context/StoreContext';

const initialCustomer = {
  firstName: '',
  lastName: '',
  email: '',
  address: '',
  city: '',
  province: 'Ontario',
  postalCode: '',
};

const initialPayment = {
  method: 'credit',
  cardName: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
  joinSplash: false,
};

export default function CheckoutPage({ navigate }) {
  const { cart, cartSubtotal, clearCart, showToast } = useStore();
  const [step, setStep] = useState(1);
  const [customer, setCustomer] = useState(initialCustomer);
  const [payment, setPayment] = useState(initialPayment);
  const [errors, setErrors] = useState({});
  const [submittedItems] = useState(cart);

  const total = cartSubtotal * 1.13;

  const updateCustomer = (event) => {
    const { name, value } = event.target;
    setCustomer((current) => ({ ...current, [name]: value }));
  };

  const updatePayment = (event) => {
    const { name, value, checked, type } = event.target;
    setPayment((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  const validateInformation = () => {
    const nextErrors = {};
    Object.entries(customer).forEach(([key, value]) => {
      if (!String(value).trim()) nextErrors[key] = 'This field is required.';
    });
    if (customer.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
      nextErrors.email = 'Enter an email in the format name@example.com.';
    }
    if (customer.postalCode && !/^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/.test(customer.postalCode)) {
      nextErrors.postalCode = 'Enter a Canadian postal code such as K1N 6N5.';
    }
    setErrors(nextErrors);
    return !Object.keys(nextErrors).length;
  };

  const validatePayment = () => {
    const nextErrors = {};
    const digits = payment.cardNumber.replace(/\s/g, '');
    if (!payment.cardName.trim()) nextErrors.cardName = 'Enter the name shown on the card.';
    if (!/^\d{16}$/.test(digits)) nextErrors.cardNumber = 'Enter 16 numbers. Use test information only.';
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(payment.expiry)) nextErrors.expiry = 'Use the format MM/YY.';
    if (!/^\d{3,4}$/.test(payment.cvv)) nextErrors.cvv = 'Enter a 3- or 4-digit security code.';
    setErrors(nextErrors);
    return !Object.keys(nextErrors).length;
  };

  const nextFromInformation = (event) => {
    event.preventDefault();
    if (!validateInformation()) {
      showToast('Please correct the highlighted information before continuing.', 'error');
      return;
    }
    setErrors({});
    setStep(2);
    showToast('Information saved. Step 2 of 4: Payment.', 'info');
  };

  const nextFromPayment = (event) => {
    event.preventDefault();
    if (!validatePayment()) {
      showToast('Payment information needs attention. Review the highlighted fields.', 'error');
      return;
    }
    setErrors({});
    setStep(3);
    showToast('Payment details saved. Review your order before submitting.', 'info');
  };

  const placeOrder = () => {
    clearCart();
    setStep(4);
    showToast('Your order has been successfully submitted. Bottoms up!', 'success');
  };

  if (!cart.length && step < 4) {
    return (
      <main className="content-shell section">
        <div className="empty-state">
          <h1>Your cart is empty.</h1>
          <p>Add a product before beginning checkout.</p>
          <button className="button button--dark" type="button" onClick={() => navigate('/shop')}>
            Return to Shop
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="content-shell section checkout-page">
      <div className="page-hero page-hero--compact">
        <p className="eyebrow">FOLLOW THE STEPS</p>
        <h1>Checkout</h1>
        <p>Your current, completed, and remaining steps stay visible throughout the process.</p>
      </div>

      <CheckoutStepper currentStep={step} />

      <div className="checkout-shell">
        {step === 1 && (
          <form className="checkout-form" onSubmit={nextFromInformation} noValidate>
            <div className="form-heading">
              <span>Step 1 of 4</span>
              <h2>Customer and shipping information</h2>
              <p>Tell us where this prototype order would be delivered.</p>
            </div>
            <div className="form-grid">
              <Field label="First name" name="firstName" value={customer.firstName} onChange={updateCustomer} error={errors.firstName} />
              <Field label="Last name" name="lastName" value={customer.lastName} onChange={updateCustomer} error={errors.lastName} />
              <Field label="Email" name="email" type="email" value={customer.email} onChange={updateCustomer} error={errors.email} full />
              <Field label="Street address" name="address" value={customer.address} onChange={updateCustomer} error={errors.address} full />
              <Field label="City" name="city" value={customer.city} onChange={updateCustomer} error={errors.city} />
              <label className="field">
                <span>Province</span>
                <select name="province" value={customer.province} onChange={updateCustomer}>
                  <option>Ontario</option>
                  <option>Quebec</option>
                  <option>British Columbia</option>
                  <option>Alberta</option>
                  <option>Manitoba</option>
                </select>
              </label>
              <Field label="Postal code" name="postalCode" value={customer.postalCode} onChange={updateCustomer} error={errors.postalCode} />
            </div>
            <div className="form-actions">
              <button className="button button--outline" type="button" onClick={() => navigate('/cart')}>Back to Cart</button>
              <button className="button button--blue" type="submit">Continue to Payment</button>
            </div>
          </form>
        )}

        {step === 2 && (
          <form className="checkout-form" onSubmit={nextFromPayment} noValidate>
            <div className="form-heading">
              <span>Step 2 of 4</span>
              <h2>Simulated payment</h2>
              <p>Use test values only. No information is transmitted or charged.</p>
            </div>
            <div className="notice notice--blue">
              Please select a type of payment. Would you like to become a member of Team SPLASH to get 10% off future orders?
            </div>
            <fieldset className="payment-options">
              <legend>Payment method</legend>
              <label><input type="radio" name="method" value="credit" checked={payment.method === 'credit'} onChange={updatePayment} /> Credit card</label>
              <label><input type="radio" name="method" value="debit" checked={payment.method === 'debit'} onChange={updatePayment} /> Debit card</label>
            </fieldset>
            <div className="form-grid">
              <Field label="Name on card" name="cardName" value={payment.cardName} onChange={updatePayment} error={errors.cardName} full />
              <Field label="Card number" name="cardNumber" inputMode="numeric" value={payment.cardNumber} onChange={updatePayment} error={errors.cardNumber} full placeholder="4242 4242 4242 4242" />
              <Field label="Expiry" name="expiry" value={payment.expiry} onChange={updatePayment} error={errors.expiry} placeholder="MM/YY" />
              <Field label="Security code" name="cvv" inputMode="numeric" value={payment.cvv} onChange={updatePayment} error={errors.cvv} />
            </div>
            <label className="check-row membership-option">
              <input type="checkbox" name="joinSplash" checked={payment.joinSplash} onChange={updatePayment} />
              <span>Join Team SPLASH for product news and a future 10% offer.</span>
            </label>
            <div className="form-actions">
              <button className="button button--outline" type="button" onClick={() => setStep(1)}>Back to Information</button>
              <button className="button button--blue" type="submit">Review Order</button>
            </div>
          </form>
        )}

        {step === 3 && (
          <section className="checkout-form">
            <div className="form-heading">
              <span>Step 3 of 4</span>
              <h2>Review your order</h2>
              <p>Confirm the visible details before submitting the prototype purchase.</p>
            </div>
            <div className="review-grid">
              <div>
                <h3>Delivery</h3>
                <p>{customer.firstName} {customer.lastName}</p>
                <p>{customer.address}</p>
                <p>{customer.city}, {customer.province} {customer.postalCode}</p>
                <p>{customer.email}</p>
                <button className="text-link" type="button" onClick={() => setStep(1)}>Edit information</button>
              </div>
              <div>
                <h3>Payment</h3>
                <p>{payment.method === 'credit' ? 'Credit card' : 'Debit card'} ending in {payment.cardNumber.replace(/\s/g, '').slice(-4)}</p>
                <p>{payment.joinSplash ? 'Team SPLASH selected' : 'Team SPLASH not selected'}</p>
                <button className="text-link" type="button" onClick={() => setStep(2)}>Edit payment</button>
              </div>
            </div>
            <div className="review-items">
              <h3>Items</h3>
              {cart.map(({ product, quantity }) => (
                <div key={product.id}><span>{quantity} × {product.name}</span><strong>${(product.price * quantity).toFixed(2)}</strong></div>
              ))}
              <div><span>Tax</span><strong>${(cartSubtotal * 0.13).toFixed(2)}</strong></div>
              <div className="order-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
            </div>
            <div className="form-actions">
              <button className="button button--outline" type="button" onClick={() => setStep(2)}>Back to Payment</button>
              <button className="button button--blue" type="button" onClick={placeOrder}>Submit Prototype Order</button>
            </div>
          </section>
        )}

        {step === 4 && (
          <section className="confirmation-panel">
            <div className="confirmation-icon" aria-hidden="true">✓</div>
            <p className="eyebrow">STEP 4 OF 4 · COMPLETE</p>
            <h2>Your order has been successfully submitted. Bottoms up!</h2>
            <p>
              A prototype confirmation would be sent to <strong>{customer.email}</strong>. No real payment was processed.
            </p>
            <div className="confirmation-summary">
              <strong>{submittedItems.reduce((count, item) => count + item.quantity, 0)} items</strong>
              <span>Order reference WD-{String(Date.now()).slice(-6)}</span>
            </div>
            <div className="notice notice--blue">
              Help us improve your next visit. The survey is optional and takes less than one minute.
            </div>
            <div className="button-row button-row--center">
              <button className="button button--blue" type="button" onClick={() => navigate('/survey')}>Rate Your Experience</button>
              <button className="button button--outline" type="button" onClick={() => navigate('/')}>Return Home</button>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

function Field({ label, error, full = false, ...inputProps }) {
  const errorId = error ? `${inputProps.name}-error` : undefined;
  return (
    <label className={full ? 'field field--full' : 'field'}>
      <span>{label}</span>
      <input {...inputProps} aria-invalid={Boolean(error)} aria-describedby={errorId} />
      {error && <small className="field-error" id={errorId}>{error}</small>}
    </label>
  );
}
