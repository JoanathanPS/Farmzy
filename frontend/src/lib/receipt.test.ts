import { describe, expect, it } from "vitest";
import { buildReceipt, formatRupees, orderTotalPaise } from "./receipt";

describe("buildReceipt", () => {
  it("adds up to the price the buyer pays", () => {
    const { lines, totalPaise } = buildReceipt({ farmer: 2400, transport: 500, helper: 200, farmzy: 50 });
    expect(totalPaise).toBe(3150);
    expect(lines.reduce((sum, l) => sum + l.paise, 0)).toBe(totalPaise);
  });

  it("stays exact for amounts that break floating point", () => {
    expect(buildReceipt({ farmer: 10, transport: 20, helper: 0, farmzy: 0 }).totalPaise).toBe(30);
  });

  it("keeps the helper on the bill even when they take nothing", () => {
    const { lines } = buildReceipt({ farmer: 2400, transport: 500, helper: 0, farmzy: 50 });
    expect(lines.map((l) => l.role)).toContain("helper");
  });

  it("rejects negative and fractional paise", () => {
    expect(() => buildReceipt({ farmer: -1, transport: 0, helper: 0, farmzy: 0 })).toThrow(RangeError);
    expect(() => buildReceipt({ farmer: 1.5, transport: 0, helper: 0, farmzy: 0 })).toThrow(RangeError);
  });

  it("does not divide by zero on an empty bill", () => {
    expect(buildReceipt({ farmer: 0, transport: 0, helper: 0, farmzy: 0 }).farmerShare).toBe(0);
  });
});

describe("order totals", () => {
  it("multiplies the bill by the weight", () => {
    expect(orderTotalPaise(3150, 185)).toBe(582750);
    expect(formatRupees(582750)).toBe("₹5,827.50");
  });

  it("rejects part kilograms", () => {
    expect(() => orderTotalPaise(3150, 1.5)).toThrow(RangeError);
  });
});
