/** Linear mix of two #rrggbb colors in sRGB: t = 0 gives a, t = 1 gives b. */
export function mix(a: string, b: string, t: number) {
  const ch = (hex: string, i: number) => parseInt(hex.slice(i, i + 2), 16);
  return (
    "#" +
    [1, 3, 5]
      .map((i) => Math.round(ch(a, i) * (1 - t) + ch(b, i) * t))
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
  );
}
