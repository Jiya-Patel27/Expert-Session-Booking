const { createBookingSchema } = require("../../src/utils/validators");

describe("Validation Schemas", () => {
  it("accepts valid booking payload", () => {
    const result = createBookingSchema.validate({
      expertId: "507f1f77bcf86cd799439011",
      name: "Client",
      email: "client@example.com",
      phone: "9999999999",
      date: "2026-05-20",
      timeSlot: "10:00 AM",
      notes: ""
    });

    expect(result.error).toBeUndefined();
  });

  it("rejects invalid booking payload", () => {
    const result = createBookingSchema.validate({
      expertId: "wrong",
      name: "",
      email: "invalid-email",
      phone: "1"
    });

    expect(result.error).toBeDefined();
  });
});
