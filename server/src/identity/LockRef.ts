/** A CKB lock script's identifying fields — enough to reconstruct it and pay
 *  it, unlike a bare hash. */
export interface LockRef {
  codeHash: string;
  hashType: "type" | "data" | "data1" | "data2";
  args: string;
}
