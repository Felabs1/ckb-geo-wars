/**
 * Display and encoding helpers shared by the settled-board path.
 *
 * These are what survived the retirement of the per-territory L1 model: the
 * board decoder needs `ownerIdToHex`, the tile-matching code needs
 * `normalizeMapIso`, and the UI needs `formatShannonsAsCkb`.
 */
export { normalizeMapIso } from "./normalizeMapIso";
export { formatShannonsAsCkb } from "./formatShannonsAsCkb";
export { ownerIdToHex } from "./ownerIdToHex";
