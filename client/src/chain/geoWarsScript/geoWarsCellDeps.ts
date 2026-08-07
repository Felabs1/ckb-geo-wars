import { ccc } from "@ckb-ccc/connector-react";
import { GEO_WARS_CELL_DEPS } from "../config";

export function geoWarsCellDeps(): ccc.CellDep[] {
  return GEO_WARS_CELL_DEPS.map((dep) => ccc.CellDep.from(dep));
}
