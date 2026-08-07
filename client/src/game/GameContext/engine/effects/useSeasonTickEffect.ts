import { useEffect } from "react";
import type { Dispatch, SetStateAction } from "react";

export function useSeasonTickEffect(setSeasonTick: Dispatch<SetStateAction<number>>): void {
  useEffect(() => {
    const id = setInterval(() => setSeasonTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [setSeasonTick]);
}
