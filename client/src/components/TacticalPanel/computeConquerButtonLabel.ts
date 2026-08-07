export interface ConquerButtonLabelParams {
  chainPending: boolean; hasPledged: boolean; liveSessionActive: boolean; alreadyOwned: boolean;
  isSimulating: boolean; isOnChain: boolean; hasSigner: boolean; canAfford: boolean; useChain: boolean;
  conquestCost: number | bigint; wallet: number; costDisplay: string;
}

/**
 * Pure translation of the original 8-level nested ternary into an equivalent
 * top-to-bottom early-return chain — same precedence, same order, same output.
 */
export function computeConquerButtonLabel(p: ConquerButtonLabelParams): string {
  if (p.chainPending) return "WAITING FOR CKB…"; if (!p.hasPledged) return "PLEDGE ALLEGIANCE FIRST";
  if (p.liveSessionActive) return p.alreadyOwned ? "ALREADY SECURED" : `CONQUER (${p.costDisplay})`;
  if (!p.isSimulating) return "ENTER GAME TO PLAY"; if (!p.isOnChain) return "REGISTER ON CHAIN FIRST";
  if (!p.hasSigner) return "CONNECT JOYID"; if (p.alreadyOwned) return "ALREADY SECURED";
  if (!p.canAfford) return p.useChain ? `NEED ${p.costDisplay} CKB` : `NEED $${Number(p.conquestCost).toFixed(3)} (HAVE $${p.wallet.toFixed(3)})`;
  return `CONQUER (${p.costDisplay})`;
}
