export function formatMoney(n: number, isSimulating: boolean): string {
  return isSimulating ? `${n.toFixed(4)} CKB` : `$${n.toFixed(3)}`;
}
