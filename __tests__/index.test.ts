import { describe, expect, it } from "bun:test";
import unmotivate, { Dev, Gen } from "../src/index";

describe("unmotivator", () => {
  describe("unmotivate()", () => {
    it("should return a string", () => {
      expect(typeof unmotivate()).toBe("string");
    });

    it("should return a non-empty string", () => {
      expect(unmotivate().length).toBeGreaterThan(0);
    });

    it("should return different quotes (probabilistic)", () => {
      const quotes = new Set<string>();
      for (let i = 0; i < 20; i++) quotes.add(unmotivate());
      expect(quotes.size).toBeGreaterThan(1);
    });
  });

  describe("Dev()", () => {
    it("should return a string", () => {
      expect(typeof Dev()).toBe("string");
    });

    it("should be accessible via unmotivate.Dev", () => {
      expect(typeof unmotivate.Dev()).toBe("string");
    });
  });

  describe("Gen()", () => {
    it("should return a string", () => {
      expect(typeof Gen()).toBe("string");
    });

    it("should be accessible via unmotivate.Gen", () => {
      expect(typeof unmotivate.Gen()).toBe("string");
    });
  });

  describe("exports", () => {
    it("should have Dev and Gen attached to unmotivate", () => {
      expect(unmotivate.Dev).toBeDefined();
      expect(unmotivate.Gen).toBeDefined();
    });
  });
});
