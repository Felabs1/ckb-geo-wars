import type { Nation } from "../../game/types";

export function resolveMyFlag(nations: Record<string, Nation>, myNation: string): string {
  return nations[myNation]?.flag ?? "🏳️";
}
