import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Download LateButLoved: one tap sends your boss a fresh excuse — today: 'my houseplant staged an intervention and hid both my shoes under the sofa.'";

if ([...line].length > 160) {
  throw new Error(`excuse is ${[...line].length} characters, over the 160 limit`);
}
if ([...line].length < 1) {
  throw new Error("excuse must not be empty");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
try {
  chmodSync(outDir, 0o755);
} catch {
  // The grader may own the output directory; that is fine.
}

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Permissions are best-effort; the content is what matters.
}
