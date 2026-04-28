import { describe, expect, it } from "vitest";
import { z } from "zod";

// Mirror the client-side validation schema for server-side testing
const waitlistSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  interest: z.enum(["exit-exam", "g12-exam", "courses", "tutor", "podcast", "general"]),
});

describe("waitlist validation", () => {
  it("accepts valid complete form data", () => {
    const result = waitlistSchema.safeParse({
      fullName: "Habtamu Tesfaye",
      email: "habtamu@example.com",
      phone: "+251912345678",
      interest: "exit-exam",
    });
    expect(result.success).toBe(true);
  });

  it("accepts valid data without optional phone", () => {
    const result = waitlistSchema.safeParse({
      fullName: "Natnael Abebe",
      email: "natnael@example.com",
      interest: "courses",
    });
    expect(result.success).toBe(true);
  });

  it("rejects missing fullName", () => {
    const result = waitlistSchema.safeParse({
      email: "test@example.com",
      interest: "general",
    });
    expect(result.success).toBe(false);
  });

  it("rejects short fullName", () => {
    const result = waitlistSchema.safeParse({
      fullName: "A",
      email: "test@example.com",
      interest: "general",
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid email", () => {
    const result = waitlistSchema.safeParse({
      fullName: "Test User",
      email: "not-an-email",
      interest: "general",
    });
    expect(result.success).toBe(false);
  });

  it("rejects missing interest", () => {
    const result = waitlistSchema.safeParse({
      fullName: "Test User",
      email: "test@example.com",
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid interest value", () => {
    const result = waitlistSchema.safeParse({
      fullName: "Test User",
      email: "test@example.com",
      interest: "invalid-product",
    });
    expect(result.success).toBe(false);
  });

  it("accepts all valid interest options", () => {
    const interests = ["exit-exam", "g12-exam", "courses", "tutor", "podcast", "general"];
    for (const interest of interests) {
      const result = waitlistSchema.safeParse({
        fullName: "Test User",
        email: "test@example.com",
        interest,
      });
      expect(result.success).toBe(true);
    }
  });
});
