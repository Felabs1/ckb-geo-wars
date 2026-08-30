/** One player's hold on one tile between quoting a price and paying it. */
export interface Reservation {
  iso: string;
  nation: string;
  playerId: string;
  priceShannons: bigint;
  invoice: string;
  paymentHash: string;
  expiresAt: number;
}
