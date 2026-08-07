import { useCallback } from "react";
import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { Tile, Nation, SuperpowerScore } from "../../../types";
import { computeNationScores, computeTopSuperpowers } from "../../../economy";

interface ApplySuperpowersDeps {
  topSuperpowersRef: MutableRefObject<string[]>;
  setTopSuperpowers: Dispatch<SetStateAction<string[]>>;
  setSuperpowerScores: Dispatch<SetStateAction<SuperpowerScore[]>>;
}

export function useApplySuperpowers({ topSuperpowersRef, setTopSuperpowers, setSuperpowerScores }: ApplySuperpowersDeps) {
  return useCallback((grid: Record<string, Tile>, nations: Record<string, Nation>) => {
    const scores = computeNationScores(grid);
    const top = computeTopSuperpowers(grid, Object.keys(nations));
    topSuperpowersRef.current = top;
    setTopSuperpowers(top);
    setSuperpowerScores(top.map((n) => ({ nation: n, score: scores[n] })));
  }, [topSuperpowersRef, setTopSuperpowers, setSuperpowerScores]);
}
