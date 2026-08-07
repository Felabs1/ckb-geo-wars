import { useCallback } from "react";
import type { RefObject } from "react";
import type { Bot, Citizen } from "../../../types";

export function useGetCitizensOfNation(coCitizensRef: RefObject<Citizen[]>, botsRef: RefObject<Bot[]>) {
  return useCallback((nation: string, pledged: boolean, playerNation: string): Citizen[] => {
    const list: Citizen[] = [];
    if (pledged && playerNation === nation) list.push({ id: "You", label: "You", pledgedNation: nation });
    coCitizensRef.current.filter((c) => c.pledgedNation === nation).forEach((c) => list.push(c));
    botsRef.current.filter((b) => b.nation === nation).forEach((b) => list.push({ id: b.id, label: `${nation.slice(0, 10)} Bot`, pledgedNation: nation }));
    return list;
  }, [coCitizensRef, botsRef]);
}
