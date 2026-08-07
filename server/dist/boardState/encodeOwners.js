import { hexToBytes } from "./hexToBytes.js";
export function encodeOwners(owners) {
    const out = [owners.length];
    for (const o of owners)
        out.push(...hexToBytes(o));
    return out;
}
