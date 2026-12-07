import { ImageResponse } from "next/og";
import { OG } from "@/constants/og";
import { OgBasket } from "@/features/og/OgBasket";

export const alt = "Basquet: baskets of stocks, from $5";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The link preview: the logo and the promise on the left, a $5 basket on the right. Styles are inline because the
// image renderer reads only those.
export default function OpengraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", alignItems: "center", justifyContent: "space-between", padding: "0 88px", background: OG.canvas }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <svg width="52" height="52" viewBox="0 0 48 48">
            <path fill={OG.ink} d="M6 22.5h36a18 18 0 0 1-36 0z" />
            <circle fill={OG.lime} cx="14.5" cy="14.5" r="6.5" />
            <circle fill={OG.ink} cx="27" cy="16" r="5" />
            <circle fill={OG.ink} cx="37" cy="17.5" r="3.5" />
          </svg>
          <span style={{ fontSize: 44, fontWeight: 700, color: OG.ink, letterSpacing: -1.5 }}>basquet</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.05, color: OG.ink, letterSpacing: -2.5 }}>
          <span>Baskets of stocks,</span>
          <span>from $5.</span>
        </div>
        <span style={{ fontSize: 28, color: OG.ink2, maxWidth: 520 }}>Buy every stock in an idea in one tap. Share it, or send it as a gift.</span>
      </div>
      <OgBasket />
    </div>,
    size,
  );
}
