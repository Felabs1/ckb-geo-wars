import type { LockRef } from "../../identity/index.js";

export interface LockCode {
  codeHash: string;
  hashType: LockRef["hashType"];
}
