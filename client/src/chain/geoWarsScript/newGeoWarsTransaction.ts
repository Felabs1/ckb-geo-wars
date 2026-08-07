import { ccc } from "@ckb-ccc/connector-react";
import { geoWarsCellDeps } from "./geoWarsCellDeps";

export function newGeoWarsTransaction(): ccc.Transaction {
  return ccc.Transaction.from({ cellDeps: geoWarsCellDeps() });
}
