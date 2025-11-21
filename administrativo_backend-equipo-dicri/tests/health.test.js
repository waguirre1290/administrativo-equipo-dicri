const request = require("supertest");
const app = require("../src/index");

describe("Health check", () => {
  it("GET /api/health debe responder ok", async () => {
    const res = await request(app).get("/api/health");

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("ok", true);
  });
});
