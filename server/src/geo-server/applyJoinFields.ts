import { ccc } from "@ckb-ccc/core";
import { ClientInfo, ParsedMessage } from "./types.js";
import { setNationNames } from "./state.js";
import { resolveLock } from "../identity/index.js";
import { client } from "../ckb/index.js";

/**
 * Resolves the address to a full lock ONCE, here — `player.id` (the hash,
 * for live "already own" comparisons) is derived from it locally rather than
 * calling resolveIdentity separately, and `player.lock` (the full script) is
 * what carries onto a conquered tile so board state v2 can build its payout
 * with no transaction scanning. If resolution fails, `player.id` stays the
 * random uuid assigned at connection: fails closed to "anonymous this
 * session," never falls back to storing a raw address as an identity.
 */
export async function applyJoinFields(player: ClientInfo, msg: ParsedMessage): Promise<void> {
  if (msg.nation) player.nation = msg.nation;
  if (Array.isArray(msg.nations) && msg.nations.length) setNationNames(msg.nations);
  if (!msg.address) return;
  player.address = msg.address;
  const lock = await resolveLock(msg.address, client());
  if (!lock) return;
  player.lock = lock;
  player.id = ccc.Script.from(lock).hash();
}
