import localFont from "next/font/local";

/**
 * Inter, the brand typeface. inter-latin.woff2 is the supplied variable font, compressed
 * and limited to Latin letters, punctuation, currency signs and arrows (105 KB, not 854 KB).
 * inter-variable.ttf is the full copy it was made from. For other alphabets, use that file here.
 */
const inter = localFont({
  src: "../styles/inter-latin.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
});

export const fontClassName = inter.variable;
