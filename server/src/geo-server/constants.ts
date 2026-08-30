export const PORT = Number(process.env.PORT ?? 8792);

// Must match client/src/game/types.ts BASE_PRICE. The markup itself now
// lives in economy/conquestPrice.ts (bigint, exact) — see applyConquest.ts.
export const BASE_PRICE = 0.05;
