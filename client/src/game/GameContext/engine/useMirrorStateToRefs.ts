import type { GameEngineState } from "./state/useGameEngineState";
import type { GameEngineRefs } from "./refs/useGameEngineRefs";

/** Runs directly in the render body (not an effect) so refs hold this render's
 * values by the time any callback defined later this render reads them. */
export function useMirrorStateToRefs(state: GameEngineState, refs: GameEngineRefs): void {
  refs.gridRef.current = state.grid;
  refs.nationsRef.current = state.nations;
  refs.myNationRef.current = state.myNation;
  refs.myNationColorRef.current = state.myNationColor;
  refs.topSuperpowersRef.current = state.topSuperpowers;
  refs.coCitizensRef.current = state.coCitizens;
}
