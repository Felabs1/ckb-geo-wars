import { GameSocket, GameSocketEvents } from "./types";
import { GEO_WS_URL } from "./GEO_WS_URL";
import { wakeGameServer } from "./wakeGameServer";
import { parseServerMessage } from "./parseServerMessage";
import { routeIncomingMessage } from "./routeIncomingMessage";
import { awaitQuote } from "./pendingQuotes";

/**
 * Bounded exception (see refactor plan): a stateful factory where `connect`,
 * `send`, `onClosedOrErrored`, `onMessage`, and the returned `join`/`conquer`/
 * `settle`/`close` methods all share private mutable state (`ws`, `attempts`,
 * `closedByUs`, `everOpened`). Splitting these into separate files would mean
 * either converting to a class or threading a shared mutable box between free
 * functions — no clearer than keeping them as one closure. The genuinely pure
 * piece (message parsing/dispatch) is already extracted into sibling files.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export function openGameSocket(events: Partial<GameSocketEvents>): GameSocket {
  let ws: WebSocket;
  let closedByUs = false;
  /** Set once we've been connected, so drops are reported as drops, not cold starts. */
  let everOpened = false;
  // A cold-starting server refuses the first connections; retry quietly before
  // telling the player anything is wrong.
  let attempts = 0;
  const MAX_ATTEMPTS = 6;
  const RETRY_MS = 5000;

  const send = (msg: Record<string, unknown>) => {
    if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(msg));
  };

  // eslint-disable-next-line max-lines-per-function -- part of the same stateful-factory bounded exception above (shares closedByUs/everOpened/attempts)
  const onClosedOrErrored = () => {
    if (closedByUs) return;
    if (everOpened) {
      events.error?.("Connection to the game server was lost.");
      return;
    }
    attempts += 1;
    if (attempts < MAX_ATTEMPTS) {
      events.connecting?.(attempts, MAX_ATTEMPTS);
      wakeGameServer();
      setTimeout(connect, RETRY_MS);
      return;
    }
    events.error?.(`Could not reach the game server at ${GEO_WS_URL}.`);
  };

  function connect(): void {
    ws = new WebSocket(GEO_WS_URL);
    ws.addEventListener("open", () => {
      everOpened = true;
      events.open?.();
    });
    ws.addEventListener("error", onClosedOrErrored);
    ws.addEventListener("close", onClosedOrErrored);
    ws.addEventListener("message", onMessage);
  }

  const onMessage = (e: MessageEvent) => {
    const msg = parseServerMessage(e.data);
    if (msg) routeIncomingMessage(events, msg);
  };

  connect();

  return {
    join: (nation, address, nations) => send({ t: "join", nation, address, nations }),
    requestQuote: (iso, nation) => {
      send({ t: "quote", iso, nation });
      return awaitQuote(iso);
    },
    conquer: (iso, nation, paymentHash) => send({ t: "conquer", iso, nation, paymentHash }),
    settle: () => send({ t: "settle" }),
    close() {
      closedByUs = true;
      ws?.close();
    },
  };
}
