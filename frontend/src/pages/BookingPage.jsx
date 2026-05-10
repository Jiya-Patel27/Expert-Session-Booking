import { useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import ErrorState from "../components/ErrorState";
import LoadingSpinner from "../components/LoadingSpinner";
import { useExpertDetails } from "../hooks/useExpertDetails";
import { createBooking } from "../services/api";
import { toInputDate } from "../utils/date";
import { validateBooking } from "../utils/validation";

function BookingPage() {
  const { expertId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { expert, groupedSlots, loading, error, refreshExpert } = useExpertDetails(expertId);
  const [submitState, setSubmitState] = useState({ submitting: false, message: "", error: "" });
  const [fieldErrors, setFieldErrors] = useState({});

  const initialDate = searchParams.get("date") || "";
  const initialTimeSlot = searchParams.get("timeSlot") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: initialDate,
    timeSlot: initialTimeSlot,
    notes: ""
  });

  const slotsByDate = useMemo(() => {
    const result = {};
    groupedSlots.forEach((group) => {
      result[toInputDate(group.date)] = group.slots || [];
    });
    return result;
  }, [groupedSlots]);

  const currentDateSlots = slotsByDate[formData.date] || [];

  function updateField(field, value) {
    setFormData((previous) => ({
      ...previous,
      [field]: value
    }));
    setFieldErrors((previous) => ({
      ...previous,
      [field]: ""
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitState({ submitting: false, message: "", error: "" });

    const validationErrors = validateBooking(formData);
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }

    const selectedSlot = currentDateSlots.find((slot) => slot.time === formData.timeSlot);
    if (selectedSlot?.isBooked) {
      setSubmitState({
        submitting: false,
        message: "",
        error: "This slot is already booked. Please choose another time."
      });
      refreshExpert();
      return;
    }

    try {
      setSubmitState({ submitting: true, message: "", error: "" });
      await createBooking({
        ...formData,
        expertId
      });
      setSubmitState({
        submitting: false,
        message: "Booking created successfully. You can now track it under My Bookings.",
        error: ""
      });
      setTimeout(() => navigate("/my-bookings"), 1200);
    } catch (submitError) {
      setSubmitState({
        submitting: false,
        message: "",
        error: submitError.message || "Booking failed. Please try again."
      });
      refreshExpert();
    }
  }

  if (loading) {
    return <LoadingSpinner label="Loading booking form..." />;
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
    <section aria-labelledby="booking-heading">
      <div className="page-header">
        <Link to={`/experts/${expertId}`} className="inline-link">
          Back to expert details
        </Link>
        <h2 id="booking-heading">Book Session with {expert.name}</h2>
      </div>

      <form className="card booking-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="name">
          Name
          <input
            id="name"
            type="text"
            value={formData.name}
            onChange={(event) => updateField("name", event.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "name-error" : undefined}
            required
          />
        </label>
        {fieldErrors.name ? (
          <p id="name-error" className="field-error">
            {fieldErrors.name}
          </p>
        ) : null}

        <label htmlFor="email">
          Email
          <input
            id="email"
            type="email"
            value={formData.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            required
          />
        </label>
        {fieldErrors.email ? (
          <p id="email-error" className="field-error">
            {fieldErrors.email}
          </p>
        ) : null}

        <label htmlFor="phone">
          Phone
          <input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? "phone-error" : undefined}
            required
          />
        </label>
        {fieldErrors.phone ? (
          <p id="phone-error" className="field-error">
            {fieldErrors.phone}
          </p>
        ) : null}

        <label htmlFor="date">
          Date
          <select
            id="date"
            value={formData.date}
            onChange={(event) => {
              updateField("date", event.target.value);
              updateField("timeSlot", "");
            }}
            aria-invalid={Boolean(fieldErrors.date)}
            aria-describedby={fieldErrors.date ? "date-error" : undefined}
            required
          >
            <option value="">Select a date</option>
            {Object.keys(slotsByDate).map((dateValue) => (
              <option key={dateValue} value={dateValue}>
                {dateValue}
              </option>
            ))}
          </select>
        </label>
        {fieldErrors.date ? (
          <p id="date-error" className="field-error">
            {fieldErrors.date}
          </p>
        ) : null}

        <label htmlFor="timeSlot">
          Time Slot
          <select
            id="timeSlot"
            value={formData.timeSlot}
            onChange={(event) => updateField("timeSlot", event.target.value)}
            aria-invalid={Boolean(fieldErrors.timeSlot)}
            aria-describedby={fieldErrors.timeSlot ? "slot-error" : undefined}
            required
          >
            <option value="">Select a time slot</option>
            {currentDateSlots.map((slot) => (
              <option key={slot.time} value={slot.time} disabled={slot.isBooked}>
                {slot.time} {slot.isBooked ? "(Booked)" : ""}
              </option>
            ))}
          </select>
        </label>
        {fieldErrors.timeSlot ? (
          <p id="slot-error" className="field-error">
            {fieldErrors.timeSlot}
          </p>
        ) : null}

        <label htmlFor="notes">
          Notes (optional)
          <textarea
            id="notes"
            rows={4}
            value={formData.notes}
            onChange={(event) => updateField("notes", event.target.value)}
            aria-invalid={Boolean(fieldErrors.notes)}
            aria-describedby={fieldErrors.notes ? "notes-error" : undefined}
            maxLength={500}
          />
        </label>
        {fieldErrors.notes ? (
          <p id="notes-error" className="field-error">
            {fieldErrors.notes}
          </p>
        ) : null}

        {submitState.error ? (
          <p className="status-box error" role="alert">
            {submitState.error}
          </p>
        ) : null}
        {submitState.message ? (
          <p className="status-box success" role="status" aria-live="polite">
            {submitState.message}
          </p>
        ) : null}

        <button type="submit" className="button" disabled={submitState.submitting}>
          {submitState.submitting ? "Booking..." : "Confirm Booking"}
        </button>
      </form>
    </section>
  );
}

export default BookingPage;
