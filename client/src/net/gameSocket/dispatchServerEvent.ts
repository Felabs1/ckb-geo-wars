import { GameSocketEvents } from "./types";
import { RawServerMessage } from "./parseServerMessage";
import { dispatchDelta } from "./dispatchDelta";

/** Flat dispatch table, one trivial delegation per server message type. */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export function dispatchServerEvent(events: Partial<GameSocketEvents>, msg: RawServerMessage): void {
  switch (msg.t) {
    case "welcome": return events.welcome?.(msg.id ?? "");
    case "board": return events.board?.(msg.tiles ?? []);
    case "delta": return dispatchDelta(events, msg);
    case "players": return events.players?.(msg.count ?? 0);
    case "rejected": return events.rejected?.(msg.iso ?? "", msg.reason ?? "rejected");
    case "settled": return events.settled?.(msg.txHash ?? "", msg.url ?? "");
    case "settleError": return events.settleError?.(msg.reason ?? "settlement failed");
    case "settleInfo": return events.settleInfo?.(msg.message ?? "");
  }
}
