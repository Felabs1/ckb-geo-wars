import type { Dispatch, SetStateAction, MutableRefObject } from "react";

export function applyPledgeState(nationName: string, color: string, setMyNation: Dispatch<SetStateAction<string>>, setMyNationColor: Dispatch<SetStateAction<string>>, myNationRef: MutableRefObject<string>): void {
  setMyNation(nationName);
  setMyNationColor(color);
  myNationRef.current = nationName;
}
