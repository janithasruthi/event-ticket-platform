
jest.mock("../config/mysql", () => ({
  execute: jest.fn(),
}));

const request = require("supertest");
const jwt = require("jsonwebtoken");
const pool = require("../config/mysql");
const app = require("../app");

describe("Day 31 - Security Tests", () => {
  let adminToken;

  beforeAll(() => {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing from test environment");
    }

    adminToken = jwt.sign(
      {
        id: 999,
        role: "admin",
      },
      process.env.JWT_SECRET,
      { expiresIn: "5m" }
    );
  });

  // ========================================
  // NoSQL Injection Protection
  // ========================================
  describe("NoSQL injection protection", () => {
    it("should reject MongoDB operator in login email", async () => {
      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: { "$ne": null },
          password: "Password123",
        });

      expect(response.statusCode).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe("Invalid input");
    });

    it("should reject MongoDB operator in login password", async () => {
      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: "test@example.com",
          password: { "$ne": null },
        });

      expect(response.statusCode).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe("Invalid input");
    });

    it("should reject MongoDB operator in registration email", async () => {
      const response = await request(app)
        .post("/api/auth/register")
        .send({
          name: "Security Test",
          email: { "$ne": null },
          password: "Password123",
        });

      expect(response.statusCode).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  // ========================================
  // SQL Injection Protection
  // ========================================
  describe("SQL injection protection", () => {
    beforeEach(() => {
      pool.execute.mockReset();
    });

    it("should safely handle SQL injection in login email", async () => {
      const maliciousEmail = "' OR '1'='1' --";

      pool.execute.mockResolvedValueOnce([[], []]);

      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: maliciousEmail,
          password: "Password123",
        });

      expect(response.statusCode).toBe(401);
      expect(pool.execute).toHaveBeenCalledTimes(1);

      const [query, params] = pool.execute.mock.calls[0];

      expect(query).toBe(
        "SELECT id, name, email, password, role FROM Users WHERE email = ?"
      );

      expect(params).toEqual([maliciousEmail.toLowerCase()]);
      expect(query).not.toContain(maliciousEmail);
    });

    it("should safely handle SQL injection in registration name", async () => {
      const maliciousName = "Test'); DROP TABLE Users; --";

      pool.execute
        .mockResolvedValueOnce([[], []])
        .mockResolvedValueOnce([{ insertId: 1001 }, []]);

      const response = await request(app)
        .post("/api/auth/register")
        .send({
          name: maliciousName,
          email: "security-test@example.com",
          password: "Password123",
        });

      expect(response.statusCode).toBe(201);
      expect(pool.execute).toHaveBeenCalledTimes(2);

      const [insertQuery, insertParams] = pool.execute.mock.calls[1];

      expect(insertQuery).toBe(
        "INSERT INTO Users (name, email, password) VALUES (?, ?, ?)"
      );

      expect(insertParams[0]).toBe(maliciousName);
      expect(insertQuery).not.toContain(maliciousName);
    });
  });

  // ========================================
  // Invalid MongoDB ObjectId Validation
  // ========================================
  describe("Invalid MongoDB ObjectId validation", () => {
    it("should reject invalid ID in GET event route", async () => {
      const response = await request(app)
        .get("/api/events/invalid-id");

      expect(response.statusCode).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe("Invalid event ID");
    });

    it("should reject invalid ID in PUT event route", async () => {
      const response = await request(app)
        .put("/api/events/invalid-id")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({ title: "Updated Event" });

      expect(response.statusCode).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe("Invalid event ID");
    });

    it("should reject invalid ID in DELETE event route", async () => {
      const response = await request(app)
        .delete("/api/events/invalid-id")
        .set("Authorization", `Bearer ${adminToken}`);

      expect(response.statusCode).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe("Invalid event ID");
    });
  });

  // ========================================
  // Pagination Validation
  // ========================================
  describe("Pagination validation", () => {
    it("should reject a negative page number", async () => {
      const response = await request(app)
        .get("/api/events?page=-1");

      expect(response.statusCode).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it("should reject a limit greater than 100", async () => {
      const response = await request(app)
        .get("/api/events?limit=101");

      expect(response.statusCode).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });
});
