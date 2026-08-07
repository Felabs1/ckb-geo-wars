import { serializeObject } from "./serializeObject";

export function serialize(value: unknown): unknown {
  if (typeof value === "bigint") return `${value.toString()}n`;
  if (value instanceof Error) return { name: value.name, message: value.message, stack: value.stack };
  if (Array.isArray(value)) return value.map(serialize);
  if (value && typeof value === "object") return serializeObject(value);
  return value;
}
