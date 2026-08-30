import type { LockRef } from "../../identity/index.js";
import { LockCode } from "./LockCode.js";
import { hexToBytes } from "../hexToBytes.js";
import { lockCodeIndexOf } from "./lockCodeIndexOf.js";

export function encodeProtocolLock(protocolLock: LockRef, lockCodes: LockCode[]): number[] {
  const args = hexToBytes(protocolLock.args);
  return [lockCodeIndexOf(protocolLock, lockCodes), args.length, ...args];
}
