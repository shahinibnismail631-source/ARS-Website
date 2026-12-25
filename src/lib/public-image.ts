import { existsSync } from "node:fs";
import { join } from "node:path";

/**
 * Returns the path if the file exists under /public, otherwise null, so a page can
 * show a placeholder until the image is added. Server components only.
 * Checked when the site is built: rebuild after adding or removing a file.
 */
export function publicImage(path: `/images/${string}`) {
  return existsSync(join(process.cwd(), "public", path)) ? path : null;
}
