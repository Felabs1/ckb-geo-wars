import { readFileSync } from "node:fs";

export function loadKeyFromFile(file: string): string | null {
  try {
    const first = readFileSync(file, "utf8").trim().split("\n")[0].trim();
    return `0x${first.replace(/^0x/, "").slice(0, 64)}`;
  } catch {
    return null;
  }
}
