export function validateConquestRequest(iso: string, nation: string): string | null {
  if (!iso || typeof iso !== "string") return "invalid territory";
  if (!nation) return "no nation";
  return null;
}
