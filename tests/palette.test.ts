import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const css = readFileSync("app/globals.css", "utf8");
const [light, dark] = [...css.matchAll(/:root \{([^}]*)\}/g)].map(([, body]) =>
  Object.fromEntries(
    [...body.matchAll(/--([\w-]+): (#[0-9a-f]{6});/g)].map(([, name, hex]) => [name, hex]),
  ),
);

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

test.each([
  ["light", light],
  ["dark", dark],
])("%s: text and links can be read on both backgrounds", (_, palette) => {
  for (const text of ["ink", "muted", "brand", "highlight", "highlight-strong", "rising", "falling"])
    for (const back of ["background", "surface"])
      expect(contrast(palette[text], palette[back])).toBeGreaterThanOrEqual(4.5);
});

test.each([
  ["light", light],
  ["dark", dark],
])("%s: the footer's links can be read", (_, palette) => {
  for (const text of ["ink", "highlight-strong"])
    expect(contrast(palette[text], palette.footer)).toBeGreaterThanOrEqual(4.5);
});

test.each([
  ["light", light],
  ["dark", dark],
])("%s: only the name, highlights and chart colors are not gray", (_, palette) => {
  for (const [name, hex] of Object.entries(palette))
    if (!/^(brand|highlight|rising|falling)/.test(name)) expect(hex).toMatch(/^#(..)\1\1$/);
});
