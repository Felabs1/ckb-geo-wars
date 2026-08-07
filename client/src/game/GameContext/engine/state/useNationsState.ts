import { useState } from "react";
import type { RefObject } from "react";
import type { Nation, SuperpowerScore } from "../../../types";
import type { SavedPledge } from "../../persistence";

export function useNationsState(savedPledgeRef: RefObject<SavedPledge | null>) {
  const [nations, setNations] = useState<Record<string, Nation>>({});
  const [myNation, setMyNation] = useState(() => savedPledgeRef.current?.myNation ?? "");
  const [myNationColor, setMyNationColor] = useState(() => savedPledgeRef.current?.myNationColor ?? "#10b981");
  const [topSuperpowers, setTopSuperpowers] = useState<string[]>([]);
  const [superpowerScores, setSuperpowerScores] = useState<SuperpowerScore[]>([]);
  return { nations, setNations, myNation, setMyNation, myNationColor, setMyNationColor, topSuperpowers, setTopSuperpowers, superpowerScores, setSuperpowerScores };
}
