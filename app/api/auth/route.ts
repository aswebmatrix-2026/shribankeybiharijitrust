import { NextResponse } from "next/server";
import { COOKIE, createToken } from "@/lib/auth";

export async function POST(req: Request) {
  const { user, password } = await req.json();
  const { ADMIN_USER, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_USER || !ADMIN_PASSWORD || user !== ADMIN_USER || password !== ADMIN_PASSWORD) {
    await new Promise((r) => setTimeout(r, 1000));
    return NextResponse.json({ error: "Galat ID ya password" }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, await createToken(), { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 8 * 3600 });
  return res;
}
export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(COOKIE);
  return res;
}
