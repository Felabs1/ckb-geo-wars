export function bytesToHex(b) {
    return `0x${Array.from(b)
        .map((x) => x.toString(16).padStart(2, "0"))
        .join("")}`;
}
