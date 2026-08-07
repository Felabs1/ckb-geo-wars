export const TESTNET_EXPLORER_TX = (txHash: string) =>
  `https://testnet.explorer.nervos.org/transaction/${txHash.replace(/^0x/, "0x")}`;
