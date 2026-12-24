import { FARMZY_FEE_PAISE, type PriceSplit } from "./receipt";

/** Made-up example used across the landing page. Always shown with an "example" label. */
export const EXAMPLE_BUYERS = [
  { name: "Hostel", kg: 40 },
  { name: "Hotel", kg: 120 },
  { name: "Shop", kg: 25 },
] as const;

export const EXAMPLE_FARM_KG = [90, 60, 35] as const;

export const EXAMPLE_KG = EXAMPLE_BUYERS.reduce((sum, b) => sum + b.kg, 0);

export const EXAMPLE_SPLIT: PriceSplit = {
  farmer: 2400,
  transport: 500,
  helper: 200,
  farmzy: FARMZY_FEE_PAISE,
};

export const EXAMPLE_SHOP_PAISE = 4500;
