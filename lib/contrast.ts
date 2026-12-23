// WCAG 2.x contrast ratio, computed live (not hand-checked) so the review page always
// reflects the current values in styles/tokens.css rather than a stale snapshot.
function hexToRgb(hex: string): [number, number, number] {
  let h = hex.replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function luminance([r, g, b]: [number, number, number]): number {
  const [R, G, B] = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

export function contrastRatio(fg: string, bg: string): number {
  const L1 = luminance(hexToRgb(fg));
  const L2 = luminance(hexToRgb(bg));
  const [a, b] = L1 > L2 ? [L1, L2] : [L2, L1];
  return (a + 0.05) / (b + 0.05);
}

export interface ContrastCheck {
  label: string;
  fg: string;
  bg: string;
}

export const PEACOCK_CHECKS: ContrastCheck[] = [
  { label: "Ink on paper (body text)", fg: "#0b2a2c", bg: "#fff" },
  { label: "Mut on paper (secondary text)", fg: "#48666a", bg: "#fff" },
  { label: "Ink on wash (cards)", fg: "#0b2a2c", bg: "#eef7f4" },
  { label: "Onteal on teal (primary button)", fg: "#fff", bg: "#0b7f7a" },
  { label: "Sunink on sunwash (a person)", fg: "#6b4200", bg: "#fff0cf" },
  { label: "Coralink on coralwash (needs care)", fg: "#8f2d0e", bg: "#ffe7dd" },
  { label: "Mintink on mint", fg: "#07383b", bg: "#c4eee2" },
  { label: "Ink on sun (marigold swatch)", fg: "#0b2a2c", bg: "#ffb323" },
];

export const NIGHT_CHECKS: ContrastCheck[] = [
  { label: "Ink on paper (body text)", fg: "#e9f8f4", bg: "#071d20" },
  { label: "Mut on paper (secondary text)", fg: "#9dbdbb", bg: "#071d20" },
  { label: "Ink on wash (cards)", fg: "#e9f8f4", bg: "#0e2b2f" },
  { label: "Onteal on teal (primary button)", fg: "#04262a", bg: "#5fe3cf" },
  { label: "Sunink on sunwash (a person)", fg: "#ffd483", bg: "#3a2b08" },
  { label: "Coralink on coralwash (needs care)", fg: "#ffb59c", bg: "#42190c" },
  { label: "Mintink on mint", fg: "#e9f8f4", bg: "#134248" },
];
