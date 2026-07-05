import { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function SurveyPage({ navigate }) {
  const { showToast } = useStore();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ rating: '', findability: '', checkout: '', comments: '' });

  const updateForm = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const submitSurvey = (event) => {
    event.preventDefault();
    if (!form.rating || !form.findability || !form.checkout) {
      showToast('Please answer the three rating questions before submitting.', 'error');
      return;
    }
    setSubmitted(true);
    showToast('We thank you for your time to rate your shopping experience!', 'success');
  };

  return (
    <main className="content-shell section survey-page">
      {!submitted ? (
        <form className="survey-card" onSubmit={submitSurvey}>
          <p className="eyebrow">OPTIONAL SURVEY</p>
          <h1>Help us improve your next visit.</h1>
          <p>Your feedback helps us improve. This survey is not required to complete a purchase.</p>

          <SurveyQuestion label="How would you rate your experience?" name="rating" value={form.rating} onChange={updateForm} />
          <SurveyQuestion label="Was it easy to find the product you wanted?" name="findability" value={form.findability} onChange={updateForm} />
          <SurveyQuestion label="How did you find the checkout process?" name="checkout" value={form.checkout} onChange={updateForm} />

          <label className="field field--full">
            <span>Anything you would like to tell us?</span>
            <textarea name="comments" rows="5" value={form.comments} onChange={updateForm} placeholder="Optional comments" />
          </label>

          <div className="form-actions">
            <button className="button button--outline" type="button" onClick={() => navigate('/')}>Skip Survey</button>
            <button className="button button--blue" type="submit">Submit Feedback</button>
          </div>
        </form>
      ) : (
        <section className="confirmation-panel">
          <div className="confirmation-icon" aria-hidden="true">✓</div>
          <h1>Thank you for helping Watered Down improve.</h1>
          <p>We thank you for your time to rate your shopping experience!</p>
          <button className="button button--dark" type="button" onClick={() => navigate('/')}>Return Home</button>
        </section>
      )}
    </main>
  );
}

function SurveyQuestion({ label, name, value, onChange }) {
  return (
    <fieldset className="survey-question">
      <legend>{label}</legend>
      <div className="rating-options">
        {['1', '2', '3', '4', '5'].map((rating) => (
          <label key={rating}>
            <input type="radio" name={name} value={rating} checked={value === rating} onChange={onChange} />
            <span>{rating}</span>
          </label>
        ))}
      </div>
      <div className="range-labels"><span>Needs work</span><span>Excellent</span></div>
    </fieldset>
  );
}
