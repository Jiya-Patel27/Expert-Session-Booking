import { useState } from "react";
import ErrorState from "../components/ErrorState";
import LoadingSpinner from "../components/LoadingSpinner";
import { useBookings } from "../hooks/useBookings";
import { toHumanDate } from "../utils/date";

const STATUS_CLASS = {
  Pending: "tag pending",
  Confirmed: "tag confirmed",
  Completed: "tag completed"
};

function MyBookingsPage() {
  const [email, setEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState("");
  const { bookings, loading, error, fetchBookings } = useBookings();

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmedEmail = email.trim();
    setSubmittedEmail(trimmedEmail);
    await fetchBookings(trimmedEmail);
  }

  return (
    <section aria-labelledby="my-bookings-heading">
      <div className="page-header">
        <h2 id="my-bookings-heading">My Bookings</h2>
        <p className="muted">Search all bookings using your booking email.</p>
      </div>

      <form className="card filters" onSubmit={handleSubmit}>
        <label htmlFor="booking-email">
          Email
          <input
            id="booking-email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="name@example.com"
          />
        </label>
        <button className="button" type="submit" disabled={loading}>
          {loading ? "Searching..." : "Get Bookings"}
        </button>
      </form>

      {loading ? <LoadingSpinner label="Loading bookings..." /> : null}
      {!loading && error ? <ErrorState message={error} /> : null}

      {!loading && !error && submittedEmail ? (
        <div className="grid booking-grid" aria-live="polite">
          {bookings.length ? (
            bookings.map((booking) => (
              <article key={booking._id} className="card">
                <h3>{booking.expertName || booking.expert?.name || "Expert Session"}</h3>
                <p>
                  <strong>Date:</strong> {toHumanDate(booking.date)}
                </p>
                <p>
                  <strong>Time:</strong> {booking.timeSlot}
                </p>
                <p>
                  <strong>Name:</strong> {booking.name}
                </p>
                <p>
                  <strong>Phone:</strong> {booking.phone}
                </p>
                <p>
                  <strong>Status:</strong>{" "}
                  <span className={STATUS_CLASS[booking.status] || "tag"}>{booking.status || "Pending"}</span>
                </p>
              </article>
            ))
          ) : (
            <div className="status-box">
              <p>No bookings found for {submittedEmail}.</p>
            </div>
          )}
        </div>
      ) : null}
    </section>
  );
}

export default MyBookingsPage;
