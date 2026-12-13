export class ColorHelper {
  static hexToRgb(hex: string, opacity?: number) {
    const def = "#fff";
    if (!hex) def;
    const h = hex.replace(/^#/, "").toLowerCase();
    let r = 0,
      g = 0,
      b = 0,
      a = 1;

    if (h.length === 3 || h.length === 4) {
      const [hr, hg, hb, ha] = h.split("");
      r = parseInt(hr + hr, 16);
      g = parseInt(hg + hg, 16);
      b = parseInt(hb + hb, 16);
      if (ha !== undefined) a = parseInt(ha + ha, 16) / 255;
    } else if (h.length === 6 || h.length === 8) {
      r = parseInt(h.slice(0, 2), 16);
      g = parseInt(h.slice(2, 4), 16);
      b = parseInt(h.slice(4, 6), 16);
      if (h.length === 8) a = parseInt(h.slice(6, 8), 16) / 255;
    } else {
      return def;
    }

    if (typeof opacity === "number") {
      const clamped = Math.max(0, Math.min(1, opacity));
      a = a * clamped;
    }

    a = Math.max(0, Math.min(1, +a.toFixed(3)));
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  }
  static darken(hex: string, percent: number): string {
    const f = parseInt(hex.slice(1), 16),
      t = percent < 0 ? 0 : 255,
      p = percent < 0 ? percent * -1 : percent,
      R = f >> 16,
      G = (f >> 8) & 0x00ff,
      B = f & 0x0000ff;
    return (
      "#" +
      (
        0x1000000 +
        (Math.round((t - R) * p) + R) * 0x10000 +
        (Math.round((t - G) * p) + G) * 0x100 +
        (Math.round((t - B) * p) + B)
      )
        .toString(16)
        .slice(1)
    );
  }
}
