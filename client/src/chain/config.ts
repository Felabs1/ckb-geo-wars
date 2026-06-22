/** Deployed Geo-Wars type script on CKB testnet (from scripts.json). */
export const GEO_WARS_SCRIPT = {
  codeHash:
    "0xd285e873ef7e240794072b5eb4baca8ba016fc28b80f6241924f1360a384b04b" as const,
  hashType: "data2" as const,
  deployTxHash:
    "0x4df3ad933782426a700b3fddc6cd3af614634f810938c08fa0293d5fc19ffa37" as const,
  deployIndex: 0,
};

export const GEO_WARS_CELL_DEPS = [
  {
    outPoint: {
      txHash: GEO_WARS_SCRIPT.deployTxHash,
      index: GEO_WARS_SCRIPT.deployIndex,
    },
    depType: "code" as const,
  },
];

/** Virtual lock id for protocol treasury in game-ledger fund flows. */
export const PROTOCOL_TREASURY_LOCK_HASH =
  "0x0000000000000000000000000000000000000000000000000000000000000001" as const;

/** Listed price for a newly registered territory (0.05 CKB). */
export const DEFAULT_LISTED_PRICE_SHANNONS = 5_000_000n;

/** Minimum occupied capacity for a live territory cell (~61 CKB). */
export const MIN_CELL_CAPACITY = 61_000_000_000n;

export const TESTNET_EXPLORER_TX = (txHash: string) =>
  `https://testnet.explorer.nervos.org/transaction/${txHash.replace(/^0x/, "0x")}`;
