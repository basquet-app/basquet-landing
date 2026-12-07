import { API_URL } from "@/constants/env";

export type Market = { stockCount: number; basketCount: number };

type StockDto = { tradable: boolean };
type BasketDto = { name: string };

// Read again every five minutes; if the API is down the page still builds, just without live numbers.
async function get<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}${path}`, { next: { revalidate: 300 } });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

// How many stocks you can buy today and how many baskets there are.
export async function getMarket(): Promise<Market> {
  const [stocks, baskets] = await Promise.all([get<{ stocks: StockDto[] }>("/stocks"), get<{ baskets: BasketDto[] }>("/baskets")]);
  return {
    stockCount: (stocks?.stocks ?? []).filter((s) => s.tradable).length,
    basketCount: baskets?.baskets.length ?? 0,
  };
}
