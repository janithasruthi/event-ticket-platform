const request = require("supertest");
const app = require("../app");

describe("Booking API Authentication", () => {
  it("should reject access without a token", async () => {
    const response = await request(app).get("/api/bookings/my");

    expect(response.statusCode).toBe(401);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe(
      "Access denied. No token provided."
    );
  });

  it("should reject an invalid JWT token", async () => {
    const response = await request(app)
      .get("/api/bookings/my")
      .set("Authorization", "Bearer invalid-token");

    expect(response.statusCode).toBe(401);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe(
      "Invalid or expired token"
    );
  });
});
