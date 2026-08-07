import type { RefObject } from "react";
import type { SavedPledge } from "../../persistence";
import { useWalletState } from "./useWalletState";
import { useGridState } from "./useGridState";
import { useNationsState } from "./useNationsState";
import { useLiveSessionState } from "./useLiveSessionState";
import { useSeasonState } from "./useSeasonState";
import { useUiState } from "./useUiState";
import { useCitizenState } from "./useCitizenState";

export function useGameEngineState(savedPledgeRef: RefObject<SavedPledge | null>) {
  return { ...useWalletState(), ...useGridState(), ...useNationsState(savedPledgeRef), ...useLiveSessionState(), ...useSeasonState(), ...useUiState(), ...useCitizenState(savedPledgeRef) };
}

export type GameEngineState = ReturnType<typeof useGameEngineState>;
