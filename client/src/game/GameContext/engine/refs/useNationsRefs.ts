import { useRef } from "react";
import type { RefObject } from "react";
import type { Nation } from "../../../types";
import type { SavedPledge } from "../../persistence";

export function useNationsRefs(savedPledgeRef: RefObject<SavedPledge | null>) {
  const nationsRef = useRef<Record<string, Nation>>({});
  const myNationRef = useRef(savedPledgeRef.current?.myNation ?? "");
  const myNationColorRef = useRef(savedPledgeRef.current?.myNationColor ?? "#10b981");
  const topSuperpowersRef = useRef<string[]>([]);
  return { nationsRef, myNationRef, myNationColorRef, topSuperpowersRef };
}
