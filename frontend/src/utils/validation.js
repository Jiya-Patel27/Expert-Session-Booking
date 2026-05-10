const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[0-9+\-\s()]{7,20}$/;

export function validateBooking(formData) {
  const errors = {};

  if (!formData.name.trim()) {
    errors.name = "Name is required.";
  }

  if (!emailRegex.test(formData.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!phoneRegex.test(formData.phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!formData.date) {
    errors.date = "Date is required.";
  }

  if (!formData.timeSlot) {
    errors.timeSlot = "Please select a time slot.";
  }

  if (formData.notes.length > 500) {
    errors.notes = "Notes can be up to 500 characters only.";
  }

  return errors;
}
