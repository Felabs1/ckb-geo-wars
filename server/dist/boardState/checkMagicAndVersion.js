import { STATE_MAGIC, STATE_VERSION } from "./constants.js";
export function checkMagicAndVersion(bytes) {
    if (bytes.length < 13)
        return false;
    for (let i = 0; i < 4; i++)
        if (bytes[i] !== STATE_MAGIC[i])
            return false;
    return bytes[4] === STATE_VERSION;
}
