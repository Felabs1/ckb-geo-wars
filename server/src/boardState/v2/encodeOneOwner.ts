import type { LockRef } from "../../identity/index.js";
import { LockCode } from "./LockCode.js";
import { hexToBytes } from "../hexToBytes.js";
import { lockCodeIndexOf } from "./lockCodeIndexOf.js";
import { u64le } from "./u64le.js";

export function encodeOneOwner(owner: LockRef, balance: bigint, lockCodes: LockCode[]): number[] {
  const args = hexToBytes(owner.args);
  return [lockCodeIndexOf(owner, lockCodes), args.length, ...args, ...u64le(balance)];
}
