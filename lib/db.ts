import { MongoClient } from "mongodb";

const g = globalThis as unknown as { _mongo?: Promise<MongoClient> };
export const hasDb = () => !!process.env.MONGODB_URI;

export async function db() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI set nahi hai");
  // ek hi connection reuse hota hai; fail hone par agli request dobara try karti hai
  g._mongo ??= new MongoClient(uri, { serverSelectionTimeoutMS: 5000 }).connect().catch((e) => { g._mongo = undefined; throw e; });
  return (await g._mongo).db(process.env.MONGODB_DB || "sbbt");
}
