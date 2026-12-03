import { describe, expect, it } from "vitest";
import { isChristmasSeason } from "./christmas";

describe("isChristmasSeason", () => {
    it("is off before December", () => {
        expect(isChristmasSeason(new Date("2026-11-30T23:59:59.000Z"))).toBe(false);
    });

    it("covers December", () => {
        expect(isChristmasSeason(new Date("2026-12-01T00:00:00.000Z"))).toBe(true);
        expect(isChristmasSeason(new Date("2026-12-31T23:59:59.000Z"))).toBe(true);
    });

    it("covers 1-10 January", () => {
        expect(isChristmasSeason(new Date("2027-01-01T00:00:00.000Z"))).toBe(true);
        expect(isChristmasSeason(new Date("2027-01-10T23:59:59.000Z"))).toBe(true);
    });

    it("is off from 11 January", () => {
        expect(isChristmasSeason(new Date("2027-01-11T00:00:00.000Z"))).toBe(false);
    });

    it("uses the UTC date, not the server's local timezone", () => {
        // 1 December 00:30 in UTC is still 30 November in UTC-1.
        expect(isChristmasSeason(new Date("2026-12-01T00:30:00.000Z"))).toBe(true);
        expect(isChristmasSeason(new Date("2026-11-30T23:30:00.000Z"))).toBe(false);
    });
});
