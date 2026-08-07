/** Listed price before conquest from the new listed price stored after conquest. */
export function listedBeforeConquest(newListedShannons: bigint): bigint {
  return (newListedShannons * 5n) / 6n;
}
