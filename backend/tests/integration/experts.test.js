const request = require("supertest");
const app = require("../../src/app");
const { initDb, createExpert } = require("./helpers");

describe("Experts API", () => {
  beforeAll(async () => {
    await initDb();
  });

  it("returns experts with pagination", async () => {
    await createExpert();
    const response = await request(app).get("/api/experts?page=1&limit=5&search=Expert");

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body.experts)).toBe(true);
    expect(response.body.pagination).toBeDefined();
  });
});
