/** Structured console logging for L1 / chain debugging. Filter DevTools by "GeoWars". */

const PREFIX = "[GeoWars]";

function serialize(value: unknown): unknown {
  if (typeof value === "bigint") {
    return `${value.toString()}n`;
  }
  if (value instanceof Error) {
    return { name: value.name, message: value.message, stack: value.stack };
  }
  if (Array.isArray(value)) {
    return value.map(serialize);
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = serialize(v);
    }
    return out;
  }
  return value;
}

function logLevel(
  level: "log" | "warn" | "error",
  module: string,
  message: string,
  data?: unknown
): void {
  const tag = `${PREFIX}:${module}`;
  if (data === undefined) {
    console[level](`${tag} ${message}`);
    return;
  }
  console[level](`${tag} ${message}`, serialize(data));
}

export const chainDebug = {
  step(module: string, message: string, data?: unknown): void {
    logLevel("log", module, message, data);
  },

  warn(module: string, message: string, data?: unknown): void {
    logLevel("warn", module, message, data);
  },

  error(module: string, message: string, err?: unknown, data?: unknown): void {
    const tag = `${PREFIX}:${module}`;
    if (data !== undefined) {
      console.error(`${tag} ${message}`, serialize(data), err);
    } else {
      console.error(`${tag} ${message}`, err);
    }
  },

  /** Log and re-throw — use at async boundaries. */
  fail(module: string, message: string, err: unknown, data?: unknown): never {
    chainDebug.error(module, message, err, data);
    throw err instanceof Error ? err : new Error(String(err));
  },
};
