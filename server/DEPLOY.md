# Deploying the Geo-Wars game server

The authoritative game server: it runs the live board during a Fiber session and
signs the CKB settlement when a game ends. It serves HTTP (health) and WebSocket
on a single port, so it fits a normal PaaS web service.

State note: the in-memory board is disposable. On boot the server reloads the
last settled board from CKB, so restarts and free-tier spin-downs do not lose
settled games (only an in-progress, unsettled board is lost).

## Render (free tier, manual Web Service)

Render Blueprints are a paid feature — create the service by hand instead.

**New + → Web Service**, connect the repo, then:

| Setting | Value |
|---|---|
| Root Directory | `server` |
| Runtime | Node |
| Build Command | `npm install --include=dev && npm run build` |
| Start Command | `node dist/geo-server.js` |
| Health Check Path | `/healthz` |
| Instance Type | Free |

`--include=dev` matters: Render sets `NODE_ENV=production`, which makes plain
`npm install` skip devDependencies — and `typescript` (needed by `npm run build`)
lives there.

**Environment variables:**

| Key | Value |
|---|---|
| `GEO_SETTLE_KEY` | raw testnet private key (`0x…`), marked **secret** |
| `CKB_RPC_URL` | `https://testnet.ckbapp.dev/` |

Do **not** set `PORT` — Render injects it and the server reads it.

Use a key funded with only what settlements need, not a main wallet: it lives on
an internet-facing host and signs real transactions.

## Point the client at it

Set in the client build environment:

```
REACT_APP_GEO_WS_URL=wss://<your-service>.onrender.com
```

Without an override the client derives `wss://<same-origin>/geo-ws` on HTTPS
(for a reverse-proxy setup like Caddy) or `ws://localhost:8792` in local dev.

## Free-tier behaviour

The service sleeps after ~15 minutes with no traffic and takes ~30–60s to wake.
The client handles this: it pings `/healthz` on page load to start the wake, and
retries the WebSocket 6× at 5s intervals, showing "Waking the game server…"
rather than an error. An active game keeps the service awake.

## Verifying a deploy

```sh
curl https://<your-service>.onrender.com/healthz
# {"ok":true,"service":"geo-wars-game-server","players":0,
#  "territories":N,"settlementConfigured":true,"settledTx":null,
#  "stateTypeArgs":"0x…"}
```

`settlementConfigured: true` confirms the key was picked up — if it is `false`,
settlement will fail at the end of a game.

`stateTypeArgs` is the Type ID of the settled-board cell (README §5.2). It is
`null` until the first settlement. Once it has a value, pin it as
`GEO_STATE_TYPE_ARGS` here and `REACT_APP_GEO_STATE_TYPE_ARGS` in the client
build — that is what makes board discovery tamper-proof rather than
"trust whatever this endpoint says".

## Alternative: VPS behind Caddy

```
your.domain {
    reverse_proxy /geo-ws* localhost:8792
}
```

Run the server with `GEO_SETTLE_KEY_FILE=/path/to/key` (chmod 600) under systemd
or pm2. Caddy handles TLS, so the client's default `wss://<origin>/geo-ws` works
with no extra configuration.
