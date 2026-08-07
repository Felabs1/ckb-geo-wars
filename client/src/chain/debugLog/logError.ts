import { PREFIX } from "./PREFIX";
import { serialize } from "./serialize";

export function logError(module: string, message: string, err?: unknown, data?: unknown): void {
  const tag = `${PREFIX}:${module}`;
  if (data !== undefined) {
    console.error(`${tag} ${message}`, serialize(data), err);
  } else {
    console.error(`${tag} ${message}`, err);
  }
}
