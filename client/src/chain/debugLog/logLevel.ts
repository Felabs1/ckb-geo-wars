import { PREFIX } from "./PREFIX";
import { serialize } from "./serialize";

type LogLevelName = "log" | "warn" | "error";

export function logLevel(level: LogLevelName, module: string, message: string, data?: unknown): void {
  const tag = `${PREFIX}:${module}`;
  if (data === undefined) return void console[level](`${tag} ${message}`);
  console[level](`${tag} ${message}`, serialize(data));
}
