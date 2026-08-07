import { useCallback } from "react";
import type { Dispatch, SetStateAction, MutableRefObject } from "react";
import type { Citizen } from "../../../types";
import { createCoCitizens, CO_CITIZENS_PER_NATION } from "../../../tribute";
import { writeSavedPledge } from "../../persistence";

type LogTxFn = (message: string, colorClass: string) => void;

export function useSpawnCoCitizens(setCoCitizens: Dispatch<SetStateAction<Citizen[]>>, coCitizensRef: MutableRefObject<Citizen[]>, logTx: LogTxFn) {
  return useCallback((nationName: string, nationColor: string) => {
    const citizens = createCoCitizens(nationName);
    setCoCitizens(citizens);
    coCitizensRef.current = citizens;
    writeSavedPledge(nationName, nationColor, citizens);
    logTx(`[CITIZENS] ${CO_CITIZENS_PER_NATION + 1} pledged to ${nationName}. Tribute requires land; max 40%/citizen.`, "text-slate-400");
  }, [logTx, setCoCitizens, coCitizensRef]);
}
