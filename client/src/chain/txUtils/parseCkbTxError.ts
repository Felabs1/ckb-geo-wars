import { extractErrorText } from "./extractErrorText";
import { matchScriptErrorHint } from "./matchScriptErrorHint";

export function parseCkbTxError(err: unknown): string {
  const text = extractErrorText(err);
  const scriptHint = matchScriptErrorHint(text);
  if (scriptHint) return scriptHint;
  if (/Insufficient/i.test(text)) return "Not enough CKB — you need ~610 CKB per territory cell plus fees";
  if (/lock/i.test(text) && /script/i.test(text)) {
    return "JoyID lock script rejected the tx — confirm the JoyID popup and ensure testnet CKB covers ~610 CKB per territory plus fees";
  }
  return text.length > 180 ? `${text.slice(0, 180)}…` : text;
}
