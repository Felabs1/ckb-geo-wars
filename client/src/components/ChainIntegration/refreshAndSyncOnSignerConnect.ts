type AsyncVoidFn = () => Promise<void>;
type SyncFromChainFn = (reason?: string) => Promise<void>;

export async function refreshAndSyncOnSignerConnect(refreshUserIdentity: AsyncVoidFn, syncFromChain: SyncFromChainFn): Promise<void> {
  await refreshUserIdentity();
  await syncFromChain("signer-connect");
}
