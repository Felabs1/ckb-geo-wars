import { ClientInfo, ParsedMessage } from "./types.js";
import { setNationNames } from "./state.js";

export function applyJoinFields(player: ClientInfo, msg: ParsedMessage): void {
  if (msg.nation) player.nation = msg.nation;
  if (Array.isArray(msg.nations) && msg.nations.length) setNationNames(msg.nations);
  if (msg.address) player.id = msg.address;
  player.address = msg.address;
}
