export function u16le(n: number): number[] {
  const b = new Uint8Array(2);
  new DataView(b.buffer).setUint16(0, n, true);
  return Array.from(b);
}
