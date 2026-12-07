import { OG, OG_ROWS } from "@/constants/og";

// The $5 basket card for the share image. Styles are inline because the image renderer reads only those.
export function OgBasket() {
  return (
    <div style={{ display: "flex", flexDirection: "column", width: 400, padding: 32, borderRadius: 28, background: OG.tile, border: `1px solid ${OG.line}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 26, fontWeight: 600, color: OG.ink }}>AI Chips</span>
          <span style={{ fontSize: 18, color: OG.ink2 }}>4 stocks · one tap</span>
        </div>
        <span style={{ fontSize: 34, color: OG.ink }}>$5.00</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 28 }}>
        {OG_ROWS.map((r) => (
          <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, gap: 8 }}>
              <span style={{ fontSize: 20, color: OG.ink }}>{r.name}</span>
              <div style={{ display: "flex", height: 6, borderRadius: 3, background: OG.track }}>
                <div style={{ width: `${r.share * 100}%`, borderRadius: 3, background: OG.lime }} />
              </div>
            </div>
            <span style={{ fontSize: 20, color: OG.ink }}>{r.amount}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: 52, marginTop: 28, borderRadius: 26, background: OG.lime, color: OG.onLime, fontSize: 20, fontWeight: 600 }}>Buy $5</div>
    </div>
  );
}
