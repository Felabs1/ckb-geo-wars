import { BASE_PRICE } from "./constants.js";
import { board } from "./state.js";
export function getConquestContext(iso) {
    const current = board.get(iso);
    return {
        current,
        prevOwnerId: current?.ownerId ?? "System",
        prevOwnerNation: current?.ownerNation ?? "Unclaimed",
        listedPrice: current?.price ?? BASE_PRICE,
    };
}
