const request = require("supertest");
const app = require("../src/index");

describe("Expedientes", () => {
  it("GET /api/expedientes debe responder 200 y un arreglo", async () => {
    const res = await request(app).get("/api/expedientes");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

});
