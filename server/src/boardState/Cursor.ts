export interface Cursor {
  bytes: Uint8Array;
  view: DataView;
  pos: number;
}

export function createCursor(bytes: Uint8Array, startPos: number): Cursor {
  return { bytes, view: new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength), pos: startPos };
}
