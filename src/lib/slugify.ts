/** "Why it matters?" becomes "why-it-matters". Letters of every language are kept. */
export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
