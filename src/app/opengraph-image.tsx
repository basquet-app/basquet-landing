import { ImageResponse } from "next/og";
import { OG, OG_TICKERS } from "@/constants/og";
import { ogFonts, ogLogos } from "@/features/og/og-assets";

export const alt = "Basquet: baskets of stocks, from $5. Tokenized stocks on Base.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LOGO = 64;

// The link preview, in the style of the posts on X: the wordmark, a tight bold headline with its second line in lime, and a
// row of company logos, on near-black with a lime glow. Styles are inline because the renderer reads only those.
export default async function OpengraphImage() {
  const [fonts, logos] = await Promise.all([ogFonts(), ogLogos()]);
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "72px 80px",
        fontFamily: "Inter",
        backgroundColor: OG.canvas,
        backgroundImage: "radial-gradient(circle at 0% 0%, rgba(212, 243, 107, 0.16), transparent 45%)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <svg width="44" height="44" viewBox="0 0 48 48">
          <path fill={OG.ink} d="M6 22.5h36a18 18 0 0 1-36 0z" />
          <circle fill={OG.lime} cx="14.5" cy="14.5" r="6.5" />
          <circle fill={OG.ink} cx="27" cy="16" r="5" />
          <circle fill={OG.ink} cx="37" cy="17.5" r="3.5" />
        </svg>
        <span style={{ fontSize: 38, fontWeight: 700, color: OG.ink, letterSpacing: -1.5 }}>basquet</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 88, fontWeight: 700, lineHeight: 1, letterSpacing: -4 }}>
          <span style={{ color: OG.ink }}>Baskets of stocks.</span>
          <span style={{ color: OG.lime, marginTop: 6 }}>From $5.</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ display: "flex" }}>
            {OG_TICKERS.map((t, i) => (
              <img key={t} src={logos[t]} width={LOGO} height={LOGO} style={{ borderRadius: LOGO, marginLeft: i ? -18 : 0, border: `3px solid ${OG.canvas}` }} alt="" />
            ))}
          </div>
          <span style={{ fontSize: 30, color: OG.ink2 }}>Tokenized stocks on Base</span>
        </div>
      </div>
    </div>,
    { ...size, fonts },
  );
}
