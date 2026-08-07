import { ccc } from "@ckb-ccc/connector-react";
import { chainDebug } from "../debugLog";
import { findTerritoryOutputIndex } from "../txUtils";
import { buildBootstrapOutput } from "./buildBootstrapOutput";
import { sendBootstrapTx } from "./sendBootstrapTx";

export async function bootstrapTerritoryOnChain(signer: ccc.Signer, countryIso: string): Promise<{ txHash: string; outPoint: { txHash: string; index: number } }> {
  chainDebug.step("Register", `bootstrapTerritoryOnChain(${countryIso}) start`);
  const client = signer.client;
  const output = await buildBootstrapOutput(client, countryIso);
  const txHash = await sendBootstrapTx(signer, output);
  const outputIndex = await findTerritoryOutputIndex(client, txHash, output.typeScript);
  const result = { txHash, outPoint: { txHash, index: outputIndex } };
  chainDebug.step("Register", "bootstrapTerritoryOnChain success", result);
  return result;
}
