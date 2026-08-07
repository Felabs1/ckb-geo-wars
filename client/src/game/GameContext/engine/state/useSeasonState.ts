import { useState } from "react";
import { TESTNET_STORAGE_KEY } from "../../persistence";

export function useSeasonState() {
  const [seasonStart, setSeasonStart] = useState(() => Date.now());
  const [seasonTick, setSeasonTick] = useState(0);
  const [isSimulating, setIsSimulating] = useState(() => sessionStorage.getItem(TESTNET_STORAGE_KEY) === "true");
  return { seasonStart, setSeasonStart, seasonTick, setSeasonTick, isSimulating, setIsSimulating };
}
