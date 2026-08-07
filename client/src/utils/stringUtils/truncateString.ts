export function truncateString(
  str: string,
  frontChars: number,
  endChars: number
): string {
  if (str.length <= frontChars + endChars) return str;
  return `${str.slice(0, frontChars)}...${str.slice(-endChars)}`;
}
