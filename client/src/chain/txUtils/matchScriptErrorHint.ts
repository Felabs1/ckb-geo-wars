import { SCRIPT_ERROR_MESSAGES } from "./scriptErrorMessages";

export function matchScriptErrorHint(text: string): string | null {
  const scriptMatch = text.match(/Script.*?(-?\d+)/i);
  if (!scriptMatch) return null;
  const code = Math.abs(parseInt(scriptMatch[1], 10));
  const hint = SCRIPT_ERROR_MESSAGES[code];
  return hint ? `Type script rejected tx (code ${code}): ${hint}` : null;
}
