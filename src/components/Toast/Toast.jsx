import { useEffect } from 'react';
import { CheckCircle2, X } from '../Icons';
import './Toast.css';

function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onClose();
    }, toast.duration || 4500);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div className="toast-container" role="status" aria-live="polite">
      <div className={`toast ${isError ? 'toast--error' : 'toast--success'}`}>
        <div className="toast__icon">
          {isError ? <X size={18} strokeWidth={2.6} /> : <CheckCircle2 size={20} strokeWidth={2.4} />}
        </div>
        <div className="toast__body">
          <strong className="toast__title">{toast.title}</strong>
          {toast.message && <p className="toast__msg">{toast.message}</p>}
        </div>
        <button type="button" className="toast__close" onClick={onClose} aria-label="Close notification">
          <X size={15} strokeWidth={2.4} />
        </button>
        <div
          className="toast__progress"
          style={{ animationDuration: `${toast.duration || 4500}ms` }}
        />
      </div>
    </div>
  );
}

export default Toast;
