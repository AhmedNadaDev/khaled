import crypto from "crypto";

export function generateApiKey() {
  const key = `pk_${crypto.randomBytes(16).toString("hex")}`;     // 32 chars
  const secret = `sk_${crypto.randomBytes(32).toString("hex")}`;  // 64 chars

  return { key, secret };
}
