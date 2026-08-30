import { compareBytes } from "./compareBytes.js";

/** Distinct nation names, sorted ascending by UTF-8 bytes. */
export function sortNations(nations: string[]): string[] {
  const seen = new Set<string>();
  for (const n of nations) if (n && n !== "Unclaimed") seen.add(n);
  const enc = new TextEncoder();
  return [...seen].sort((a, b) => compareBytes(enc.encode(a), enc.encode(b)));
}
