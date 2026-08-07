import { useEffect } from "react";
import type { Dispatch, SetStateAction, MutableRefObject } from "react";

export function useTpsEffect(totalTxRef: MutableRefObject<number>, setTps: Dispatch<SetStateAction<number>>): void {
  useEffect(() => {
    const interval = setInterval(() => {
      setTps(totalTxRef.current);
      totalTxRef.current = 0;
    }, 1000);
    return () => clearInterval(interval);
  }, [totalTxRef, setTps]);
}
