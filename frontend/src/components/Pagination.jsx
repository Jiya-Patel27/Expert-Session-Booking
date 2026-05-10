function Pagination({ page, totalPages, onPageChange }) {
  if (!totalPages || totalPages <= 1) {
    return null;
  }

  const pages = [];
  for (let current = 1; current <= totalPages; current += 1) {
    pages.push(
      <button
        key={current}
        type="button"
        className={`page-button ${current === page ? "active" : ""}`}
        onClick={() => onPageChange(current)}
        aria-current={current === page ? "page" : undefined}
      >
        {current}
      </button>
    );
  }

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        type="button"
        className="button secondary"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
      >
        Previous
      </button>
      <div className="page-list">{pages}</div>
      <button
        type="button"
        className="button secondary"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
      >
        Next
      </button>
    </nav>
  );
}

export default Pagination;
