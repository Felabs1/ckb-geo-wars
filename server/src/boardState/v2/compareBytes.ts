/** Byte-then-length ordering — the one comparator every sorted dictionary in
 *  this format uses, so a Rust re-implementation of "is this sorted?" only
 *  has to match one simple rule. */
export function compareBytes(a: Uint8Array, b: Uint8Array): number {
  const len = Math.min(a.length, b.length);
  for (let i = 0; i < len; i++) {
    if (a[i] !== b[i]) return a[i] - b[i];
  }
  return a.length - b.length;
}
