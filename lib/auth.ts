const enc = new TextEncoder();
export const COOKIE = "sbbt_admin";

async function hmac(data: string) {
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new Error("AUTH_SECRET missing");
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return Array.from(new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(data))), (b) => b.toString(16).padStart(2, "0")).join("");
}
export async function createToken() {
  const exp = String(Date.now() + 8 * 3600e3);
  return `${exp}.${await hmac(exp)}`;
}
export async function verifyToken(token?: string) {
  const [exp, sig] = (token || "").split(".");
  if (!sig || Number(exp) < Date.now() || !process.env.AUTH_SECRET) return false;
  return sig === (await hmac(exp));
}
