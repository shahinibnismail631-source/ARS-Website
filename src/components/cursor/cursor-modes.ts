export type CursorMode = "default" | "link" | "button" | "image" | "field" | "text";

const LIME = "rgba(198, 255, 52, 1)";
const LIME_SOFT = "rgba(198, 255, 52, 0.12)";
const LIME_CLEAR = "rgba(198, 255, 52, 0)";

/** Shape of the trailing ring for each mode. */
export const ringStyles: Record<
  CursorMode,
  { width: number; height: number; borderRadius: number; backgroundColor: string; borderColor: string }
> = {
  default: { width: 34, height: 34, borderRadius: 50, backgroundColor: LIME_CLEAR, borderColor: LIME },
  link: { width: 56, height: 56, borderRadius: 50, backgroundColor: LIME_SOFT, borderColor: LIME },
  button: { width: 84, height: 84, borderRadius: 50, backgroundColor: LIME_CLEAR, borderColor: LIME },
  image: { width: 92, height: 92, borderRadius: 50, backgroundColor: LIME, borderColor: LIME },
  field: { width: 3, height: 28, borderRadius: 2, backgroundColor: LIME, borderColor: LIME },
  text: { width: 18, height: 18, borderRadius: 50, backgroundColor: LIME_CLEAR, borderColor: LIME },
};

/** The word RISE: beside the pointer normally, inside the disc on images, hidden over text. */
export const labelStyles: Record<CursorMode, { x: number; y: number; opacity: number; scale: number; color: string }> = {
  default: { x: 40, y: 20, opacity: 1, scale: 1, color: LIME },
  link: { x: 52, y: 26, opacity: 1, scale: 1, color: LIME },
  button: { x: 66, y: 34, opacity: 1, scale: 1, color: LIME },
  image: { x: 0, y: 0, opacity: 1, scale: 1.5, color: "rgba(0, 0, 0, 1)" },
  field: { x: 16, y: 10, opacity: 0, scale: 0.6, color: LIME },
  text: { x: 24, y: 14, opacity: 0, scale: 0.6, color: LIME },
};

const FIELD = "input:not([type=checkbox], [type=radio], [type=button], [type=submit]), textarea, [contenteditable=true]";
const BUTTON = "button, [role=button], input, select, summary, label";
const TEXT = "p, h1, h2, h3, h4, h5, h6, li, dt, dd, blockquote, figcaption, td, th";

/**
 * Decide the mode from whatever is under the pointer. Any element can force one
 * with data-cursor="image" (or link, button, field, text, default).
 */
export function resolveCursorMode(target: EventTarget | null): CursorMode {
  if (!(target instanceof Element)) return "default";
  const forced = target.closest<HTMLElement>("[data-cursor]")?.dataset.cursor;
  if (forced && forced in ringStyles) return forced as CursorMode;
  if (target.closest(FIELD)) return "field";
  if (target.closest("img, picture, video")) return "image";
  if (target.closest(BUTTON)) return "button";
  if (target.closest("a[href]")) return "link";
  if (target.closest(TEXT)) return "text";
  return "default";
}
