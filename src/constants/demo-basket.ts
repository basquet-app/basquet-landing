import type { Basket } from "@/types/basket";

// Used only to draw the phone pictures when the backend can't be reached; live baskets replace it otherwise.
export const DEMO_BASKET: Basket = {
  id: "chip-kings",
  name: "Chip Kings",
  description: "The companies that design, make and equip the world’s chips.",
  curator: { name: "Nia Okafor", handle: "niabuilds" },
  allocation: [
    { label: "NVDA", weight: 25, color: 1 },
    { label: "TSM", weight: 20, color: 2 },
    { label: "AVGO", weight: 20, color: 3 },
    { label: "AMD", weight: 15, color: 4 },
    { label: "ASML", weight: 10, color: 5 },
    { label: "QCOM", weight: 10, color: 6 },
  ],
  returnPct: 38.2,
  period: "1Y",
  spark: [10, 12, 11, 14, 13, 16, 15, 18, 17, 21, 20, 24, 23, 27, 26, 30],
  holders: 128,
  minAmount: 5,
  featured: true,
};
