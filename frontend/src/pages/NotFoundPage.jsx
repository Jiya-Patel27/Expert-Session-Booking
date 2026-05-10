import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <section className="status-box">
      <h2>Page not found</h2>
      <p>The requested page does not exist.</p>
      <Link className="button" to="/experts">
        Go to Experts
      </Link>
    </section>
  );
}

export default NotFoundPage;
