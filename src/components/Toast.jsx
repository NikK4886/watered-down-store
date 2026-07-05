import { useEffect } from 'react';
import { useStore } from '../context/StoreContext';

export default function Toast() {
  const { toast, setToast } = useStore();

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(timer);
  }, [toast, setToast]);

  if (!toast) return null;

  return (
    <div className={`toast toast--${toast.type}`} role="status" aria-live="polite">
      <span>{toast.message}</span>
      <button type="button" aria-label="Dismiss notification" onClick={() => setToast(null)}>
        ×
      </button>
    </div>
  );
}
