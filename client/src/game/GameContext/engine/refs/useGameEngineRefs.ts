import type { RefObject } from "react";
import type { SavedPledge } from "../../persistence";
import { useGridRefs } from "./useGridRefs";
import { useNationsRefs } from "./useNationsRefs";
import { useLiveSessionRefs } from "./useLiveSessionRefs";
import { useUiRefs } from "./useUiRefs";
import { useCitizenRefs } from "./useCitizenRefs";

export function useGameEngineRefs(savedPledgeRef: RefObject<SavedPledge | null>) {
  return { ...useGridRefs(), ...useNationsRefs(savedPledgeRef), ...useLiveSessionRefs(), ...useUiRefs(), ...useCitizenRefs(savedPledgeRef) };
}

export type GameEngineRefs = ReturnType<typeof useGameEngineRefs>;
