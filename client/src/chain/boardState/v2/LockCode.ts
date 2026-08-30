import type { LockRef } from "../types";

export interface LockCode {
  codeHash: string;
  hashType: LockRef["hashType"];
}
