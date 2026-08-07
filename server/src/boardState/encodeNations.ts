export function encodeNations(nations: string[]): number[] {
  const out: number[] = [nations.length];
  for (const n of nations) {
    const bytes = new TextEncoder().encode(n).slice(0, 255);
    out.push(bytes.length, ...bytes);
  }
  return out;
}
