import { hexToBytes } from "./hexToBytes.js";

export function encodeOwners(owners: string[]): number[] {
  const out: number[] = [owners.length];
  for (const o of owners) out.push(...hexToBytes(o));
  return out;
}
