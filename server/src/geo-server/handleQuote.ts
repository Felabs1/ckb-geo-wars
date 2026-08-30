import { WebSocket } from "ws";
import { ClientInfo, ParsedMessage } from "./types.js";
import { validateConquestRequest } from "./validateConquestRequest.js";
import { createQuote } from "./quotes/index.js";
import { sendQuote } from "./sendQuote.js";
import { sendConquestRejected } from "./sendConquestRejected.js";

export async function handleQuote(ws: WebSocket, player: ClientInfo, msg: ParsedMessage): Promise<void> {
  const iso = msg.iso ?? "";
  const nation = msg.nation ?? player.nation ?? "";
  const invalidReason = validateConquestRequest(iso, nation);
  if (invalidReason) return sendConquestRejected(ws, player, iso, invalidReason);

  const outcome = await createQuote(iso, nation, player.id);
  if (!outcome.ok) return sendConquestRejected(ws, player, iso, outcome.reason);
  sendQuote(ws, outcome.reservation);
}
