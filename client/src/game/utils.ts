export function stringToColor(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  let color = "#";
  for (let i = 0; i < 3; i++) {
    let value = (hash >> (i * 8)) & 0xff;
    value = Math.max(100, value);
    color += ("00" + value.toString(16)).slice(-2);
  }
  return color;
}

export function getCountryFlag(countryCode: string): string {
  if (!countryCode) return "🏳️";
  return countryCode
    .toUpperCase()
    .replace(/./g, (char) =>
      String.fromCodePoint(char.charCodeAt(0) + 127397)
    );
}

export function hexToAm5Color(hex: string): number {
  return parseInt(hex.replace(/^#/, ""), 16);
}
