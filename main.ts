import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "My AI coworker turned our standup into four tasks, assigned all four to me, and blocked its afternoon for focus time.";

if (ENTRY_LINE.includes("\n") || [...ENTRY_LINE].length > 120) {
  throw new Error("Entry violates single-line or 120-character limit");
}

const outDir = process.env.LOCAL_OUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, ENTRY_LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644);
