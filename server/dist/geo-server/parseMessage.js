export function parseMessage(raw) {
    try {
        return JSON.parse(String(raw));
    }
    catch {
        return null;
    }
}
