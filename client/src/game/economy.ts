import { MULTIPLIER } from "./types";

/** Total tribute skim per conquest (split equally among Top 3 Hotspots). */
export const TRIBUTE_RATE = 0.02;
/** Protocol treasury fee per conquest payment. */
export const PROTOCOL_FEE_RATE = 0.01;
/** Bonus to conqueror when a conquest knocks a nation out of Top 3. */
export const KINGMAKER_BONUS_RATE = 0.005;
/** Max share of a nation's tribute pool for one citizen. */
export const MAX_CITIZEN_TRIBUTE_SHARE = 0.4;
/** Minimum personal empire ($) to receive tribute (no free-rider equal split). */
export const MIN_EMPIRE_FOR_TRIBUTE = 0.001;
/** One-time join bonus on first pledge. */
export const NEW_PLAYER_BONUS = 2.0;
/** Demo season length (ms). */
export const SEASON_DURATION_MS = 15 * 60 * 1000;
/** After 50% of season, unclaimed tiles get this discount. */
export const LATE_SEASON_UNCLAIMED_DISCOUNT = 0.5;

export interface ConquestBreakdown {
  listedPrice: number;
  payment: number;
  principal: number;
  profit: number;
  protocolFee: number;
  tributePool: number;
  sellerPayout: number;
}

export function conquestPayment(listedPrice: number): number {
  return listedPrice * MULTIPLIER;
}

export function computeConquestBreakdown(listedPrice: number): ConquestBreakdown {
  const payment = conquestPayment(listedPrice);
  const principal = listedPrice;
  const profit = listedPrice * (MULTIPLIER - 1);
  const protocolFee = payment * PROTOCOL_FEE_RATE;
  const tributePool = payment * TRIBUTE_RATE;
  const sellerPayout = payment - protocolFee - tributePool;

  return {
    listedPrice,
    payment,
    principal,
    profit,
    protocolFee,
    tributePool,
    sellerPayout,
  };
}

export function effectiveListedPrice(
  tile: { price: number; ownerNation: string },
  seasonProgress: number
): number {
  if (tile.ownerNation !== "Unclaimed") return tile.price;
  if (seasonProgress >= 0.5) {
    return tile.price * LATE_SEASON_UNCLAIMED_DISCOUNT;
  }
  return tile.price;
}

export function computeNationScores(
  grid: Record<string, { price: number; ownerNation: string }>
): Record<string, number> {
  const scores: Record<string, number> = {};
  Object.values(grid).forEach((tile) => {
    if (tile.ownerNation !== "Unclaimed") {
      scores[tile.ownerNation] =
        (scores[tile.ownerNation] || 0) + tile.price;
    }
  });
  return scores;
}

export function computeTopSuperpowers(
  grid: Record<string, { price: number; ownerNation: string }>,
  nationNames: string[]
): string[] {
  const scores = computeNationScores(grid);
  nationNames.forEach((n) => {
    if (scores[n] === undefined) scores[n] = 0;
  });
  return Object.keys(scores)
    .sort((a, b) => scores[b] - scores[a])
    .filter((n) => scores[n] > 0)
    .slice(0, 3);
}
