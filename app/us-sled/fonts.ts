import localFont from "next/font/local";

// Self-hosted (not next/font/google): Google Fonts intermittently serves these
// families from extension-less `fonts.gstatic.com/l/font?kit=` URLs, which
// Next 15's Google font loader can't parse, so `next build` failed at random
// (including on the server). The files in ./fonts are the exact latin-subset
// variable woff2 files Google serves (byte-identical to what next/font/google
// downloaded), so rendering is unchanged. Licensed under the SIL Open Font
// License 1.1. Weight ranges cover the weights the design uses.

// Display / headings — the dominant typeface in the new SLED design.
const hanken = localFont({
  src: "./fonts/HankenGrotesk-latin.woff2",
  weight: "400 800",
  style: "normal",
  variable: "--font-display",
  display: "swap",
});

// Body / UI copy.
const jakarta = localFont({
  src: "./fonts/PlusJakartaSans-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-body",
  display: "swap",
});

// Mono — labels, procurement codes, kickers.
const splineMono = localFont({
  src: "./fonts/SplineSansMono-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-mono",
  display: "swap",
});

// Applied to the .sled-root wrapper so sled.css var(--font-*) references resolve.
export const sledFontClass = `${hanken.variable} ${jakarta.variable} ${splineMono.variable}`;
