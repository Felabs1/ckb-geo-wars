import { GEO_HTTP_URL } from "../../net/gameSocket/GEO_HTTP_URL";

/** Ask the game server which state cell is the real one. Null when the server
 *  is asleep, unreachable, or has never settled a board. */
export async function fetchStateTypeArgsFromServer(): Promise<string | null> {
  try {
    const res = await fetch(`${GEO_HTTP_URL}/healthz`);
    const data = (await res.json()) as { stateTypeArgs?: string | null };
    return data.stateTypeArgs ?? null;
  } catch {
    return null;
  }
}
