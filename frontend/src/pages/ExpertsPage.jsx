import { useEffect } from "react";
import ErrorState from "../components/ErrorState";
import ExpertCard from "../components/ExpertCard";
import LoadingSpinner from "../components/LoadingSpinner";
import Pagination from "../components/Pagination";
import { useExperts } from "../hooks/useExperts";

function ExpertsPage() {
  const {
    experts,
    page,
    setPage,
    search,
    setSearch,
    category,
    setCategory,
    categories,
    totalPages,
    totalItems,
    loading,
    error
  } = useExperts();

  useEffect(() => {
    setPage(1);
  }, [search, category, setPage]);

  return (
    <section aria-labelledby="experts-heading">
      <div className="page-header">
        <h2 id="experts-heading">Find an Expert</h2>
        <p className="muted">Browse experts, filter by category, and book your session in real time.</p>
      </div>

      <form className="card filters" onSubmit={(event) => event.preventDefault()} aria-label="Expert filters">
        <label htmlFor="search-input">
          Search by name
          <input
            id="search-input"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="e.g. Jane Doe"
          />
        </label>

        <label htmlFor="category-input">
          Filter by category
          <input
            id="category-input"
            list="categories"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            placeholder="e.g. Career, Fitness"
          />
        </label>
        <datalist id="categories">
          {categories.map((item) => (
            <option key={item} value={item} />
          ))}
        </datalist>

        <button
          type="button"
          className="button secondary"
          onClick={() => {
            setSearch("");
            setCategory("");
          }}
        >
          Clear Filters
        </button>
      </form>

      <p className="muted" aria-live="polite">
        {loading ? "Loading experts..." : `Showing ${experts.length} of ${totalItems} experts`}
      </p>

      {loading ? <LoadingSpinner label="Loading experts..." /> : null}
      {!loading && error ? <ErrorState message={error} /> : null}

      {!loading && !error ? (
        <div className="grid experts-grid">
          {experts.length ? (
            experts.map((expert) => <ExpertCard key={expert._id} expert={expert} />)
          ) : (
            <div className="status-box">
              <p>No experts found for the selected filters.</p>
            </div>
          )}
        </div>
      ) : null}

      {!loading && !error ? (
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      ) : null}
    </section>
  );
}

export default ExpertsPage;
