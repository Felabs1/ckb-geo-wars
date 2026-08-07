import { useRef } from "react";
import { readSavedPledge } from "../persistence";

export function useSavedPledgeRef() {
  return useRef(readSavedPledge());
}
