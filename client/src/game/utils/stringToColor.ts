import { hashStringToInt } from "./hashStringToInt";

export function stringToColor(str: string): string {
  const hash = hashStringToInt(str);
  let color = "#";
  for (let i = 0; i < 3; i++) {
    let value = (hash >> (i * 8)) & 0xff;
    value = Math.max(100, value);
    color += ("00" + value.toString(16)).slice(-2);
  }
  return color;
}
