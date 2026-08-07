import { ParsedMessage } from "./types.js";

export function parseMessage(raw: unknown): ParsedMessage | null {
  try {
    return JSON.parse(String(raw)) as ParsedMessage;
  } catch {
    return null;
  }
}
