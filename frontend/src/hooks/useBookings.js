import { useState } from "react";
import { getBookingsByEmail } from "../services/api";

export function useBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchBookings(email) {
    if (!email) {
      setBookings([]);
      return;
    }

    try {
      setLoading(true);
      setError("");
      const response = await getBookingsByEmail(email);
      setBookings(response?.bookings || response?.data || []);
    } catch (fetchError) {
      setError(fetchError.message || "Unable to fetch bookings.");
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }

  return {
    bookings,
    loading,
    error,
    fetchBookings
  };
}
