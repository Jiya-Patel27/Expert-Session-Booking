import { Link } from "react-router-dom";

function ExpertCard({ expert }) {
  return (
    <article className="card expert-card">
      <h3>{expert.name}</h3>
      <p>
        <strong>Category:</strong> {expert.category}
      </p>
      <p>
        <strong>Experience:</strong> {expert.experience} years
      </p>
      <p>
        <strong>Rating:</strong> {expert.rating}
      </p>
      <Link className="button" to={`/experts/${expert._id}`}>
        View Details
      </Link>
    </article>
  );
}

export default ExpertCard;
