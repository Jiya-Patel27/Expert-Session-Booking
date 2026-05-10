function LoadingSpinner({ label = "Loading..." }) {
  return (
    <div className="status-box" role="status" aria-live="polite" aria-label={label}>
      <span className="spinner" aria-hidden="true"></span>
      <p>{label}</p>
    </div>
  );
}

export default LoadingSpinner;
