/**
 * The Type ID args that identify the one true state cell.
 *
 * Type ID (RFC 0022) guarantees at most one live cell can ever carry a given
 * args value, so searching by it is unforgeable: nobody can plant a decoy board
 * with a newer timestamp. The args are only knowable after the cell is first
 * created, so the flow is:
 *
 *   1. first settlement creates the cell and calls `setStateTypeArgs`
 *   2. the server logs the value and publishes it on /healthz
 *   3. the operator pins it as GEO_STATE_TYPE_ARGS (server) and
 *      REACT_APP_GEO_STATE_TYPE_ARGS (client)
 *
 * Until it is pinned, discovery falls back to searching by the settler's lock,
 * which works but is only as trustworthy as "no one bothered to plant a decoy".
 */
const PINNED = process.env.GEO_STATE_TYPE_ARGS?.trim() || null;

let discovered: string | null = null;

/** The pinned args if configured, else whatever this process has discovered. */
export function getStateTypeArgs(): string | null {
  return PINNED ?? discovered;
}

/** Remember args learned at runtime (cell creation, or a lock-based lookup). */
export function setStateTypeArgs(args: string): void {
  discovered = args;
}

/** True when the args came from env rather than runtime discovery. */
export function stateTypeArgsPinned(): boolean {
  return PINNED !== null;
}
