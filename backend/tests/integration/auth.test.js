const request = require("supertest");
const app = require("../../src/app");
const { initDb } = require("./helpers");

describe("Auth API", () => {
  beforeAll(async () => {
    await initDb();
  });

  it("registers and logs in a user", async () => {
    const registerRes = await request(app).post("/api/auth/register").send({
      name: "Test User",
      email: "user@test.com",
      password: "Password@123"
    });

    expect(registerRes.statusCode).toBe(201);
    expect(registerRes.body.token).toBeDefined();

    const loginRes = await request(app).post("/api/auth/login").send({
      email: "user@test.com",
      password: "Password@123"
    });

    expect(loginRes.statusCode).toBe(200);
    expect(loginRes.body.token).toBeDefined();
  });
});
