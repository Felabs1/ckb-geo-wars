import { Citizen } from "../types";
import { CO_CITIZENS_PER_NATION } from "./constants";

export function createCoCitizens(nationName: string): Citizen[] {
  return Array.from({ length: CO_CITIZENS_PER_NATION }, (_, i) => ({
    id: `sim_${nationName}_${i}`,
    label: `Citizen ${String.fromCharCode(65 + i)}`,
    pledgedNation: nationName,
  }));
}
