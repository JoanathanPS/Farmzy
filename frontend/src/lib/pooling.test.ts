import { describe, expect, it } from "vitest";
import { amounts, findPool } from "./pooling";

const order = (id: number, crop: string, town: string, needInDays: number) => ({ id, crop, town, needInDays });

describe("pooling", () => {
  const orders = [order(1, "tomato", "Tambaram", 6), order(2, "tomato", "Tambaram", 3), order(3, "onion", "Tambaram", 3)];

  it("joins the closest order for the same crop and town", () => {
    expect(findPool({ crop: "tomato", town: "Tambaram", needInDays: 4 }, orders)?.id).toBe(2);
  });

  it("starts a new order when the crop, town or day doesn't fit", () => {
    expect(findPool({ crop: "okra", town: "Tambaram", needInDays: 3 }, orders)).toBeUndefined();
    expect(findPool({ crop: "tomato", town: "Kanchipuram", needInDays: 3 }, orders)).toBeUndefined();
    expect(findPool({ crop: "tomato", town: "Tambaram", needInDays: 9 }, orders)).toBeUndefined();
  });

  it("counts what is still needed", () => {
    expect(amounts({ parts: [{ kg: 40 }, { kg: 120 }, { kg: 25 }], offers: [{ kg: 60 }, { kg: 35 }] })).toEqual({
      askedKg: 185,
      suppliedKg: 95,
      leftKg: 90,
    });
  });
});
