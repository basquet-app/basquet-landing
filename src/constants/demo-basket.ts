import type { Basket } from "@/types/basket";

// Used only to draw the phone pictures when the backend can't be reached; live baskets replace it otherwise.
export const DEMO_BASKET: Basket = {
  id: "moonshots",
  name: "Moonshots",
  description: "Rockets, robotaxis and bitcoin: SpaceX, Tesla and Strategy in one basket.",
  curator: { name: "Basquet", handle: "basquet" },
  allocation: [
    { label: "SPCX", weight: 40, color: 1 },
    { label: "TSLA", weight: 35, color: 2 },
    { label: "MSTR", weight: 25, color: 3 },
  ],
  returnPct: 38.2,
  period: "1Y",
  spark: [10, 12, 11, 14, 13, 16, 15, 18, 17, 21, 20, 24, 23, 27, 26, 30],
  holders: 128,
  minAmount: 5,
  featured: true,
};
