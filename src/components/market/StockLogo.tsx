import Image from "next/image";
import { cn } from "@/lib/cn";

// Coinbase's Tokenized Stocks API serves each stock token's logo by its symbol (the ticker plus "c"), as the apps use it.
const logoUrl = (ticker: string) => `https://api.coinbase.com/v1/tokenized-stocks/images/${encodeURIComponent(`${ticker}c`)}`;

// A company's logo in a circle, loaded straight from Coinbase; the ticker sits next to it, so the image itself is decorative.
export function StockLogo({ ticker, className }: { ticker: string; className?: string }) {
  return <Image src={logoUrl(ticker)} alt="" width={64} height={64} unoptimized className={cn("size-7 flex-none rounded-full bg-paper object-cover ring-1 ring-glass-line", className)} />;
}
