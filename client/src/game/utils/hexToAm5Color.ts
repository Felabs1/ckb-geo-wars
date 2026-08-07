export function hexToAm5Color(hex: string): number {
  return parseInt(hex.replace(/^#/, ""), 16);
}
