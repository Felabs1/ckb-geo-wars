import { ClientInfo, ConquestResolution } from "./types.js";
import { validateConquestRequest } from "./validateConquestRequest.js";
import { getConquestContext } from "./getConquestContext.js";
import { applyConquest } from "./applyConquest.js";

/** Resolve one conquest authoritatively. Returns the delta or a rejection. */
export function resolveConquest(player: ClientInfo, iso: string, nation: string): ConquestResolution {
  const invalidReason = validateConquestRequest(iso, nation);
  if (invalidReason) return { ok: false, reason: invalidReason };
  const { current, prevOwnerId, prevOwnerNation, listedPrice } = getConquestContext(iso);
  if (current && current.ownerId === player.id) return { ok: false, reason: "you already own this territory" };
  const tile = applyConquest(player, iso, nation, listedPrice);
  return { ok: true, tile, prevOwnerId, prevOwnerNation, listedPrice };
}
