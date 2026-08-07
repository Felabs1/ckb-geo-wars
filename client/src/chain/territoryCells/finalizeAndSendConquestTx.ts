import { ccc } from "@ckb-ccc/connector-react";
import { assertSufficientCkb, sendGeoWarsTx } from "../txUtils";

export async function finalizeAndSendConquestTx(signer: ccc.Signer, tx: ccc.Transaction, buyerLock: ccc.Script, sellerPayoutOnChain: bigint): Promise<string> {
  await assertSufficientCkb(signer, 0n, sellerPayoutOnChain);
  await tx.completeFeeChangeToLock(signer, buyerLock);
  return sendGeoWarsTx(signer, tx, "conquer");
}
