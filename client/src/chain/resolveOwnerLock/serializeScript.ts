import { ccc } from "@ckb-ccc/connector-react";

export function serializeScript(script: ccc.Script): string {
  return JSON.stringify({ codeHash: script.codeHash, hashType: script.hashType, args: script.args });
}
