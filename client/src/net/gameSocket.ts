/**
 * Client transport to the authoritative Geo-Wars game server (server/geo-server.ts).
 *
 * During a live session, conquests are sent here and the server broadcasts the
 * resulting board deltas to every player in real time — this is what replaces the
 * old cell-polling "sync" and the local bots. Game state (board) is authoritative
 * on the server; the client renders it and derives the display economy locally.
 *
 * Money is handled separately by Fikey (@fikey/connect): each conquest is a Fiber
 * micro-payment, and final ownership settles on CKB at close. This module is only
 * the game-state wire.
 */

/** One territory's authoritative state, as the server sees it. */
export interface ServerTile {
  iso: string;
  ownerId: string;
  ownerNation: string;
  price: number;
}

export interface DeltaContext {
  buyerId: string;
  prevOwnerId: string;
  prevOwnerNation: string;
  listedPrice: number;
}

export interface GameSocketEvents {
  /** Connected to the game server. */
  open(): void;
  /** Retrying while the server cold-starts (free PaaS spin-up). */
  connecting(attempt: number, max: number): void;
  /** The server assigned/confirmed our player id (address in a Fikey session). */
  welcome(myId: string): void;
  /** Full authoritative board on join. */
  board(tiles: ServerTile[]): void;
  /** A single territory changed (someone conquered it). */
  delta(tile: ServerTile, ctx: DeltaContext): void;
  /** Live player count. */
  players(count: number): void;
  /** Our conquest was rejected (e.g. we already own it). */
  rejected(iso: string, reason: string): void;
  /** The board settled on CKB (server-signed anchor cell). */
  settled(txHash: string, url: string): void;
  /** Settlement failed (e.g. no server key configured). */
  settleError(reason: string): void;
  /** Progress note during settlement. */
  settleInfo(message: string): void;
  /** Socket-level failure (server down, dropped). */
  error(message: string): void;
}

export interface GameSocket {
  join(nation: string, address?: string, nations?: string[]): void;
  conquer(iso: string, nation: string): void;
  /** Request the once-per-game on-chain settlement of the final board. */
  settle(): void;
  close(): void;
}

/**
 * Where the authoritative game server lives.
 *
 * - Explicit override wins (REACT_APP_GEO_WS_URL).
 * - Served over HTTPS (deployed): use wss:// on the SAME origin under /geo-ws,
 *   so a reverse proxy (Caddy) can terminate TLS and forward to the server. A
 *   plain ws:// URL would be blocked by the browser as mixed content.
 * - Local dev over http: talk to the server directly on :8792.
 */
function resolveGeoWsUrl(): string {
  const override = process.env.REACT_APP_GEO_WS_URL;
  if (override) return override;
  if (window.location.protocol === "https:") {
    return `wss://${window.location.host}/geo-ws`;
  }
  return `ws://${window.location.hostname}:8792`;
}

const GEO_WS_URL = resolveGeoWsUrl();

/**
 * Nudge the server awake over HTTP before opening the socket. Free PaaS tiers
 * (Render) spin a service down when idle and take ~30-60s to cold start; without
 * this the first WebSocket attempt just fails and the player sees an error.
 */
export function wakeGameServer(): void {
  const httpUrl = GEO_WS_URL.replace(/^ws/, "http");
  void fetch(`${httpUrl.replace(/\/$/, "")}/healthz`, { mode: "no-cors" }).catch(
    () => {}
  );
}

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
    let msg: {
      t?: string;
      id?: string;
      tiles?: ServerTile[];
      tile?: ServerTile;
      buyerId?: string;
      prevOwnerId?: string;
      prevOwnerNation?: string;
      listedPrice?: number;
      count?: number;
      iso?: string;
      reason?: string;
      txHash?: string;
      url?: string;
      message?: string;
    };
    try {
      msg = JSON.parse(String(e.data)) as typeof msg;
    } catch {
      return;
    }
    switch (msg.t) {
      case "welcome":
        return events.welcome?.(msg.id ?? "");
      case "board":
        return events.board?.(msg.tiles ?? []);
      case "delta":
        if (!msg.tile) return;
        return events.delta?.(msg.tile, {
          buyerId: msg.buyerId ?? msg.tile.ownerId,
          prevOwnerId: msg.prevOwnerId ?? "System",
          prevOwnerNation: msg.prevOwnerNation ?? "Unclaimed",
          listedPrice: msg.listedPrice ?? 0,
        });
      case "players":
        return events.players?.(msg.count ?? 0);
      case "rejected":
        return events.rejected?.(msg.iso ?? "", msg.reason ?? "rejected");
      case "settled":
        return events.settled?.(msg.txHash ?? "", msg.url ?? "");
      case "settleError":
        return events.settleError?.(msg.reason ?? "settlement failed");
      case "settleInfo":
        return events.settleInfo?.(msg.message ?? "");
    }
  };

  connect();

  return {
    join: (nation, address, nations) => send({ t: "join", nation, address, nations }),
    conquer: (iso, nation) => send({ t: "conquer", iso, nation }),
    settle: () => send({ t: "settle" }),
    close() {
      closedByUs = true;
      ws?.close();
    },
  };
}
