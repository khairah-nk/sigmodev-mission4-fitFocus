function Toast({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="toast-box" role="status" aria-live="polite">
      <span>{message}</span>
      <button className="toast-close" onClick={onClose} aria-label="Close message">
        ✕
      </button>
    </div>
  );
}

export default Toast;
