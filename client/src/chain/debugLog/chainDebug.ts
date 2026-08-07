import { logLevel } from "./logLevel";
import { logError } from "./logError";

/** step/warn/error/fail bundled as one namespace object — a documented exception
 * to one-symbol-per-file, since `chainDebug` itself is the single exported symbol. */
export const chainDebug = {
  step: (module: string, message: string, data?: unknown) => logLevel("log", module, message, data),
  warn: (module: string, message: string, data?: unknown) => logLevel("warn", module, message, data),
  error: logError,
  /** Log and re-throw — use at async boundaries. */
  fail: (module: string, message: string, err: unknown, data?: unknown): never => {
    chainDebug.error(module, message, err, data);
    throw err instanceof Error ? err : new Error(String(err));
  },
};
