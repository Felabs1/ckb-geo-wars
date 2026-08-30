/** Live Fiber sessions move real CKB; the sandbox is play money. */
export function formatStatMoney(n: number, digits: number, liveSession: boolean): string {
  return liveSession ? `${n.toFixed(digits)} CKB` : `$${n.toFixed(digits)}`;
}
