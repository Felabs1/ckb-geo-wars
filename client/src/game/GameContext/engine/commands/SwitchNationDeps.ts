import type { Dispatch, SetStateAction, MutableRefObject } from "react";

type LogTxFn = (message: string, colorClass: string) => void;
type ShowToastFn = (message: string, type?: "info" | "success" | "warning" | "error") => void;
type SpawnCoCitizensFn = (nationName: string, nationColor: string) => void;

export interface SwitchNationDeps {
  wallet: number;
  myNationRef: MutableRefObject<string>;
  setMyNation: Dispatch<SetStateAction<string>>;
  setMyNationColor: Dispatch<SetStateAction<string>>;
  setWallet: Dispatch<SetStateAction<number>>;
  setCitizenYields: Dispatch<SetStateAction<Record<string, number>>>;
  logTx: LogTxFn;
  showToast: ShowToastFn;
  spawnCoCitizens: SpawnCoCitizensFn;
  addToProtocol: (amount: number) => void;
}
