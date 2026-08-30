/**
 * `npm run verify -- <txHash>` — fetch a real settlement transaction, pull
 * its round log out of the witness, decode the previous and new board
 * cells, replay the log, and diff the result against what the transaction
 * actually claims. This is the third-party verifiability story for the
 * hotspot/tribute economy (plan item 19): anyone can run this against a
 * real settlement and confirm its arithmetic follows from its own log,
 * without trusting the server that produced it.
 */
import { ccc } from "@ckb-ccc/core";
import { client } from "../ckb/index.js";
import { decodeBoardState, BoardState } from "../boardState/index.js";
import { decodeRoundLog, verifyTransition } from "../replay/index.js";
import { emptyGenesisBoard } from "./emptyGenesisBoard.js";

async function fetchPrevious(inputs: ccc.CellInput[]): Promise<BoardState | null> {
  if (inputs.length === 0) return null;
  const prevRes = await client().getTransaction(inputs[0].previousOutput.txHash);
  const prevData = prevRes?.transaction.outputsData[Number(inputs[0].previousOutput.index)];
  if (!prevData) return null;
  return decodeBoardState(ccc.bytesFrom(prevData));
}

async function main(): Promise<void> {
  const txHash = process.argv[2];
  if (!txHash) {
    console.error("usage: npm run verify -- <txHash>");
    process.exitCode = 1;
    return;
  }

  const res = await client().getTransaction(txHash);
  if (!res) {
    console.error(`transaction not found: ${txHash}`);
    process.exitCode = 1;
    return;
  }
  const tx = res.transaction;

  const claimed = decodeBoardState(ccc.bytesFrom(tx.outputsData[0]));
  if (!claimed) {
    console.error("could not decode the output cell as board state v2 — is this actually a settlement tx?");
    process.exitCode = 1;
    return;
  }

  const witnessArgs = tx.getWitnessArgsUnsafe(0);
  if (!witnessArgs?.outputType) {
    console.error("no round log found in witness[0].output_type — this settlement predates the round log (or isn't one).");
    process.exitCode = 1;
    return;
  }
  const decodedLog = decodeRoundLog(ccc.bytesFrom(witnessArgs.outputType));
  if (!decodedLog) {
    console.error("witness[0].output_type did not decode as a round log");
    process.exitCode = 1;
    return;
  }

  const previous = (await fetchPrevious(tx.inputs)) ?? emptyGenesisBoard(claimed.protocolLock);
  const result = verifyTransition(previous, decodedLog.entries, claimed, 0, 0);

  console.log(`tx:       ${txHash}`);
  console.log(`entries:  ${decodedLog.entries.length}`);
  console.log(`tiles:    ${claimed.tiles.length}`);
  console.log(result.ok ? "PASS — the settlement's arithmetic matches its own round log exactly." : `FAIL — ${result.reason}`);
  process.exitCode = result.ok ? 0 : 1;
}

main().catch((err: unknown) => {
  console.error(err);
  process.exitCode = 1;
});
