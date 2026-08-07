let idCounter = 0;

export function nextId(): string {
  idCounter += 1;
  return String(idCounter);
}
