import { createHash } from "crypto";

const env = () => {
  const { CLOUDINARY_CLOUD_NAME: cloud, CLOUDINARY_API_KEY: key, CLOUDINARY_API_SECRET: secret } = process.env;
  return cloud && key && secret ? { cloud, key, secret } : null;
};
const need = () => {
  const c = env();
  if (!c) throw new Error("Cloudinary env variables set nahi hain");
  return c;
};

export function sign(params: Record<string, string>) {
  const { cloud, key, secret } = need();
  const timestamp = String(Math.floor(Date.now() / 1000));
  const all: Record<string, string> = { ...params, timestamp };
  const str = Object.keys(all).sort().map((k) => `${k}=${all[k]}`).join("&");
  return { cloud, fields: { ...all, api_key: key, signature: createHash("sha1").update(str + secret).digest("hex") } };
}
