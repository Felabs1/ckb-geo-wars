export function formatCkb(shannonStr: string): string {
  return (Number(shannonStr) / 1e8).toFixed(2);
}
