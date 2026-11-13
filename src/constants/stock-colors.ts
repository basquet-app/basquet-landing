import type { StockColor } from "@/types/stock";

export const STOCK_FILL: Record<StockColor, string> = {
  1: "bg-stock-1",
  2: "bg-stock-2",
  3: "bg-stock-3",
  4: "bg-stock-4",
  5: "bg-stock-5",
  6: "bg-stock-6",
  other: "bg-stock-other",
};

export const STOCK_STROKE: Record<StockColor, string> = {
  1: "stroke-stock-1",
  2: "stroke-stock-2",
  3: "stroke-stock-3",
  4: "stroke-stock-4",
  5: "stroke-stock-5",
  6: "stroke-stock-6",
  other: "stroke-stock-other",
};

// For SVG shapes, which take fill rather than background.
export const STOCK_SVG_FILL: Record<StockColor, string> = {
  1: "fill-stock-1",
  2: "fill-stock-2",
  3: "fill-stock-3",
  4: "fill-stock-4",
  5: "fill-stock-5",
  6: "fill-stock-6",
  other: "fill-stock-other",
};
