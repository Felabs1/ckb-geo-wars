import { ccc } from "@ckb-ccc/connector-react";
import { GEO_WARS_SCRIPT } from "../config";

/** Type script args: territory input index + territory output index. */
export function buildGeoWarsTypeScript(inputIndex = 0, outputIndex = 0): ccc.Script {
  const args = ccc.hexFrom(new Uint8Array([inputIndex, outputIndex]));
  return ccc.Script.from({ codeHash: GEO_WARS_SCRIPT.codeHash, hashType: GEO_WARS_SCRIPT.hashType, args });
}
