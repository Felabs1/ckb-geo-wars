import { MULTIPLIER } from "../types";
import { ConquestBreakdown } from "./ConquestBreakdown";
import { conquestPayment } from "./conquestPayment";
import { computeConquestFees } from "./computeConquestFees";

export function computeConquestBreakdown(listedPrice: number): ConquestBreakdown {
  const payment = conquestPayment(listedPrice);
  const fees = computeConquestFees(payment);
  return { listedPrice, payment, principal: listedPrice, profit: listedPrice * (MULTIPLIER - 1), ...fees };
}
