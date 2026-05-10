function ErrorState({ message, onRetry }) {
  return (
    <div className="status-box error" role="alert">
      <p>{message || "Something went wrong. Please try again."}</p>
      {onRetry ? (
        <button type="button" className="button secondary" onClick={onRetry}>
          Retry
        </button>
      ) : null}
    </div>
  );
}

export default ErrorState;
