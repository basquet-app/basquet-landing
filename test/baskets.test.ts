import { afterEach, describe, expect, it, vi } from "vitest";
import { listBaskets, pickShowcase } from "@/services/baskets";
import type { Basket } from "@/types/basket";

const basket = (id: string, returnPct: number, featured = false) =>
  ({ id, name: id, description: "", curator: { name: "Nia", handle: "nia" }, allocation: [], returnPct, period: "1Y", spark: [], holders: 0, minAmount: 5, featured }) as Basket;

describe("baskets", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("leads with the featured basket, then the best returns", () => {
    const picked = pickShowcase([basket("a", 5), basket("b", 30), basket("c", -2, true), basket("d", 12)], 3);
    expect(picked.map((b) => b.id)).toEqual(["c", "b", "d"]);
  });

  it("maps the backend's money strings and missing curators", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ baskets: [{ ...basket("x", 1), minAmount: "5.00", curator: null, allocation: [{ label: "NVDA", weight: 100 }] }] })));
    const [b] = await listBaskets();
    expect(b.minAmount).toBe(5);
    expect(b.curator.name).toBe("Someone");
    expect(b.allocation[0].color).toBe(1);
  });

  it("returns no baskets instead of failing when the backend is down", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => { throw new Error("ECONNREFUSED"); }));
    await expect(listBaskets()).resolves.toEqual([]);
    vi.stubGlobal("fetch", vi.fn(async () => new Response("nope", { status: 503 })));
    await expect(listBaskets()).resolves.toEqual([]);
  });
});
