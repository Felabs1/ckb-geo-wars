export function resolveActiveButtonStyle(isActive: boolean, color: string): { borderColor: string; boxShadow: string } | undefined {
  return isActive ? { borderColor: color, boxShadow: `0 0 10px ${color}50` } : undefined;
}
