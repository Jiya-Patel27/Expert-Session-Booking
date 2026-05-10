import { Link, useParams } from "react-router-dom";
import ErrorState from "../components/ErrorState";
import LoadingSpinner from "../components/LoadingSpinner";
import SlotGroup from "../components/SlotGroup";
import { useExpertDetails } from "../hooks/useExpertDetails";
import { useRealtimeSlots } from "../hooks/useRealtimeSlots";

function ExpertDetailsPage() {
  const { id } = useParams();
  const { expert, groupedSlots, loading, error, refreshExpert } = useExpertDetails(id);

  useRealtimeSlots(id, refreshExpert);

  if (loading) {
    return <LoadingSpinner label="Loading expert details..." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={refreshExpert} />;
  }

  if (!expert) {
    return (
      <div className="status-box">
        <p>Expert details are unavailable.</p>
      </div>
    );
  }

  return (
    <section aria-labelledby="expert-name">
      <div className="page-header">
        <Link to="/experts" className="inline-link">
          Back to experts
        </Link>
        <h2 id="expert-name">{expert.name}</h2>
      </div>

      <div className="card">
        <p>
          <strong>Category:</strong> {expert.category}
        </p>
        <p>
          <strong>Experience:</strong> {expert.experience} years
        </p>
        <p>
          <strong>Rating:</strong> {expert.rating}
        </p>
        {expert.bio ? (
          <p>
            <strong>About:</strong> {expert.bio}
          </p>
        ) : null}
      </div>

      <div className="page-header">
        <h3>Available Slots</h3>
        <p className="muted" aria-live="polite">
          Slot list refreshes automatically when other users book.
        </p>
      </div>
      <SlotGroup expertId={id} groupedSlots={groupedSlots} />
    </section>
  );
}

export default ExpertDetailsPage;
