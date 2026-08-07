import { ccc } from "@ckb-ccc/connector-react";

export async function lockFromInputCell(client: ccc.Client, outPoint: ccc.OutPoint): Promise<ccc.Script | null> {
  const res = await client.getTransaction(outPoint.txHash);
  if (!res?.transaction) return null;
  const output = res.transaction.outputs[Number(outPoint.index)];
  return output?.lock ?? null;
}
