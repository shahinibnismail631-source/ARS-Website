/**
 * Removes the generated .next folder before dev and build.
 * OneDrive marks synced folders in a way that Next.js cannot delete on Windows
 * (EPERM: operation not permitted, unlink), so Windows removes it instead.
 */
import { execFileSync } from "node:child_process";
import { existsSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const target = join(root, ".next");

if (existsSync(target)) {
  if (process.platform === "win32") {
    execFileSync("cmd.exe", ["/d", "/c", "rmdir", "/s", "/q", ".next"], { cwd: root, stdio: "inherit" });
  } else {
    rmSync(target, { recursive: true, force: true });
  }
  if (existsSync(target)) {
    console.error("Could not remove .next. Stop any running site, pause OneDrive syncing and try again.");
    process.exit(1);
  }
}
