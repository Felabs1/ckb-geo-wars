export function formatBalance(balanceStr: string): string {
  const number = parseFloat(balanceStr);
  if (isNaN(number)) return "0.00";
  return number.toFixed(2);
}
