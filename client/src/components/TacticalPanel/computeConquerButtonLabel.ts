export interface ConquerButtonLabelParams {
  chainPending: boolean; hasPledged: boolean; liveSessionActive: boolean; alreadyOwned: boolean;
  canAfford: boolean; conquestCost: number; wallet: number; costDisplay: string;
}

/**
 * Top-to-bottom precedence chain for the conquer button's caption. Eligibility
 * (pledged, not already owned) is mode-independent — a live Fiber session only
 * changes what "afford" means (Fikey's spending cap vs. the sandbox wallet),
 * so it affects the NEED-money message, not whether the button works at all.
 */
export function computeConquerButtonLabel(p: ConquerButtonLabelParams): string {
  if (p.chainPending) return "WAITING FOR CKB…";
  if (!p.hasPledged) return "PLEDGE ALLEGIANCE FIRST";
  if (p.alreadyOwned) return "ALREADY SECURED";
  if (!p.canAfford) {
    return p.liveSessionActive ? `NEED ${p.costDisplay}` : `NEED $${p.conquestCost.toFixed(3)} (HAVE $${p.wallet.toFixed(3)})`;
  }
  return `CONQUER (${p.costDisplay})`;
}
