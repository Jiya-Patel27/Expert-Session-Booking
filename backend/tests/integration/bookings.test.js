const request = require("supertest");
const app = require("../../src/app");
const { initDb, createAdmin, createExpert } = require("./helpers");

describe("Bookings API", () => {
  let expert;
  let adminToken;

  beforeAll(async () => {
    await initDb();
  });

  beforeEach(async () => {
    expert = await createExpert();
    await createAdmin();
    const loginRes = await request(app).post("/api/auth/login").send({
      email: "admin@test.com",
      password: "Admin@1234"
    });
    adminToken = loginRes.body.token;
  });

  it("creates booking and blocks duplicate booking on same slot", async () => {
    const payload = {
      expertId: expert._id.toString(),
      name: "Client A",
      email: "client@test.com",
      phone: "9999999999",
      date: "2026-05-20",
      timeSlot: "10:00 AM",
      notes: ""
    };

    const first = await request(app).post("/api/bookings").send(payload);
    expect(first.statusCode).toBe(201);

    const second = await request(app).post("/api/bookings").send(payload);
    expect(second.statusCode).toBe(409);
  });

  it("updates booking status for admin user", async () => {
    const createRes = await request(app).post("/api/bookings").send({
      expertId: expert._id.toString(),
      name: "Client B",
      email: "clientb@test.com",
      phone: "8888888888",
      date: "2026-05-20",
      timeSlot: "11:00 AM",
      notes: "Please confirm early"
    });

    const bookingId = createRes.body.booking._id;
    const patchRes = await request(app)
      .patch(`/api/bookings/${bookingId}/status`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ status: "Confirmed" });

    expect(patchRes.statusCode).toBe(200);
    expect(patchRes.body.booking.status).toBe("Confirmed");
  });
});
