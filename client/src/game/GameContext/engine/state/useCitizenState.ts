import { useState } from "react";
import type { RefObject } from "react";
import type { Citizen, LastTributeEvent, ConquestTxBreakdown } from "../../../types";
import type { FundFlowRecord } from "../../../fundFlowTypes";
import type { SavedPledge } from "../../persistence";

export function useCitizenState(savedPledgeRef: RefObject<SavedPledge | null>) {
  const [coCitizens, setCoCitizens] = useState<Citizen[]>(() => savedPledgeRef.current?.coCitizens ?? []);
  const [citizenYields, setCitizenYields] = useState<Record<string, number>>({});
  const [lastTributeEvent, setLastTributeEvent] = useState<LastTributeEvent | null>(null);
  const [lastConquestBreakdown, setLastConquestBreakdown] = useState<ConquestTxBreakdown | null>(null);
  const [lastFundFlow, setLastFundFlow] = useState<FundFlowRecord | null>(null);
  return { coCitizens, setCoCitizens, citizenYields, setCitizenYields, lastTributeEvent, setLastTributeEvent, lastConquestBreakdown, setLastConquestBreakdown, lastFundFlow, setLastFundFlow };
}
