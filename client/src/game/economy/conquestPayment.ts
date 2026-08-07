import { MULTIPLIER } from "../types";

export function conquestPayment(listedPrice: number): number {
  return listedPrice * MULTIPLIER;
}
