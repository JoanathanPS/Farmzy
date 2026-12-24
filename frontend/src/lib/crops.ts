/** Prices are made-up examples, for one kg, in paise. */
export const CROPS = {
  tomato: { en: "Tomatoes", ta: "தக்காளி", pricePaise: 2400 },
  onion: { en: "Onions", ta: "வெங்காயம்", pricePaise: 2800 },
  brinjal: { en: "Brinjal", ta: "கத்தரிக்காய்", pricePaise: 2600 },
  okra: { en: "Okra", ta: "வெண்டைக்காய்", pricePaise: 3200 },
  banana: { en: "Bananas", ta: "வாழைப்பழம்", pricePaise: 3000 },
} as const;

export type Crop = keyof typeof CROPS;
export const CROP_KEYS = Object.keys(CROPS) as Crop[];

export const TOWNS = {
  Chengalpattu: { km: 18, transportPaise: 500 },
  Tambaram: { km: 35, transportPaise: 700 },
  Kanchipuram: { km: 42, transportPaise: 800 },
} as const;

export type Town = keyof typeof TOWNS;
export const TOWN_KEYS = Object.keys(TOWNS) as Town[];

export const BUYERS = ["Hostel", "Hotel", "Shop", "School", "Caterer"] as const;
export type Buyer = (typeof BUYERS)[number];

export const cropName = (crop: string, lang: "en" | "ta" = "en") => CROPS[crop as Crop]?.[lang] ?? crop;
