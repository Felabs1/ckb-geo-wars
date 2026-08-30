import { MARKUP_DIVISOR } from "./constants.js";

/** listed × 1.2, as exact integer math — matches the deployed Rust contract's
 *  `price + price / 5` exactly (see ckb_geo_wars_contract/.../types.rs). */
export function conquestPrice(listed: bigint): bigint {
  return listed + listed / MARKUP_DIVISOR;
}
