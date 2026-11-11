import { API_URL } from "@/constants/env";
import { colorAt } from "@/lib/stock-color";
import type { Basket } from "@/types/basket";
import type { Person } from "@/types/person";

type BasketDto = Omit<Basket, "minAmount" | "curator"> & { minAmount: string; curator: Person | null };

const SOMEONE: Person = { name: "Someone", handle: "" };

function toBasket(dto: BasketDto): Basket {
  const allocation = dto.allocation.map((item, i) => ({ ...item, color: colorAt(i, item.color) }));
  return { ...dto, curator: dto.curator ?? SOMEONE, allocation, minAmount: Number(dto.minAmount) || 0 };
}

// The landing page should never fail because the backend is down: no baskets just hides that section.
export async function listBaskets(): Promise<Basket[]> {
  try {
    const res = await fetch(`${API_URL}/baskets`, { next: { revalidate: 300 } });
    if (!res.ok) return [];
    const { baskets } = (await res.json()) as { baskets: BasketDto[] };
    return baskets.map(toBasket);
  } catch {
    return [];
  }
}

// Featured first, then the best returns, so the page leads with what's worth looking at.
export function pickShowcase(baskets: Basket[], count: number): Basket[] {
  return [...baskets].sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.returnPct - a.returnPct).slice(0, count);
}

// People share their winners, so the share card shows the best performer.
export function bestOf(baskets: Basket[]): Basket {
  return baskets.reduce((top, b) => (b.returnPct > top.returnPct ? b : top));
}
