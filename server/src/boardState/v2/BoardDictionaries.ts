import type { LockRef } from "../../identity/index.js";
import { LockCode } from "./LockCode.js";

export interface BoardDictionaries {
  lockCodes: LockCode[];
  owners: LockRef[];
  nations: string[];
}
