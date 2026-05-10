const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

async function parseResponse(response) {
  let payload = null;

  try {
    payload = await response.json();
  } catch (_error) {
    payload = null;
  }

  if (!response.ok) {
    const message =
      payload?.message || payload?.error || `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return payload;
}

async function request(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  return parseResponse(response);
}

export function getExperts({ page = 1, limit = 6, search = "", category = "" }) {
  const query = new URLSearchParams({
    page: String(page),
    limit: String(limit)
  });

  if (search.trim()) {
    query.set("search", search.trim());
  }
  if (category.trim()) {
    query.set("category", category.trim());
  }

  return request(`/experts?${query.toString()}`);
}

export function getExpertById(id) {
  return request(`/experts/${id}`);
}

export function createBooking(payload) {
  return request("/bookings", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function getBookingsByEmail(email) {
  const query = new URLSearchParams({ email });
  return request(`/bookings?${query.toString()}`);
}

export function updateBookingStatus(id, status) {
  return request(`/bookings/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status })
  });
}

export { BASE_URL };
