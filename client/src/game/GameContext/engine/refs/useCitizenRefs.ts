import { useRef } from "react";
import type { RefObject } from "react";
import type { Bot, Citizen } from "../../../types";
import type { SavedPledge } from "../../persistence";

export function useCitizenRefs(savedPledgeRef: RefObject<SavedPledge | null>) {
  const botsRef = useRef<Bot[]>([]);
  const coCitizensRef = useRef<Citizen[]>(savedPledgeRef.current?.coCitizens ?? []);
  return { botsRef, coCitizensRef };
}
