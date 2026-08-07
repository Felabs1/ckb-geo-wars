export function formatStatMoney(n: number, digits: number, isSimulating: boolean): string {
  return isSimulating ? `${n.toFixed(digits)} CKB` : `$${n.toFixed(digits)}`;
}
