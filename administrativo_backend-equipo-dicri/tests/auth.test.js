const request = require("supertest");
const app = require("../src/index");

describe("Auth", () => {
  it("POST /api/auth/login debe fallar con credenciales inválidas", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ usuario: "fake", password: "fake" });

    expect([400, 401]).toContain(res.statusCode);
    expect(res.body).toHaveProperty("mensaje");
  });
});
