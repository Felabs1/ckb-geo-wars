export const SCRIPT_ERROR_MESSAGES: Record<number, string> = {
  1: "CKB sys error (wrong input/output index?)",
  2: "Territory data too short (redeploy contract — genesis mint support required)",
  3: "Invalid territory data (version/encoding)",
  4: "Invalid price markup (must be listed × 1.20)",
  5: "Owner unchanged (not a valid conquest)",
  6: "New owner cannot be unclaimed",
  7: "Home nation must be set (pledge first)",
  8: "Output cell capacity below minimum",
};
