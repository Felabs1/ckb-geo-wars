import { useEffect } from "react";
import { chainDebug } from "../../chain";
import { wakeGameServer } from "../../net/gameSocket";

/**
 * Nudge the game server awake on page load. On a free PaaS tier it spins
 * down when idle, so warming it here means it is ready by the time the
 * player finishes connecting their wallet and hits Enter Game.
 */
export function useWakeServerEffect(): void {
  useEffect(() => {
    chainDebug.step("Bridge", 'Geo-Wars L1 debug enabled — filter DevTools console by "GeoWars"');
    wakeGameServer();
  }, []);
}
