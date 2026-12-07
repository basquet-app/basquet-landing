import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { OG_TICKERS } from "@/constants/og";

const dir = join(process.cwd(), "assets/og");

// Inter at the weights the image uses; the renderer has no fonts of its own beyond a plain regular.
export async function ogFonts() {
  const load = (file: string) => readFile(join(dir, file));
  const [regular, bold] = await Promise.all([load("Inter_400Regular.ttf"), load("Inter_700Bold.ttf")]);
  return [
    { name: "Inter", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Inter", data: bold, weight: 700 as const, style: "normal" as const },
  ];
}

// The logos as data URLs, saved from Coinbase so the build doesn't need the network.
export async function ogLogos(): Promise<Record<string, string>> {
  const pairs = await Promise.all(OG_TICKERS.map(async (t) => [t, `data:image/png;base64,${(await readFile(join(dir, `${t}.png`))).toString("base64")}`] as const));
  return Object.fromEntries(pairs);
}
