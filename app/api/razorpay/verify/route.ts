import { createHmac, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  const { razorpay_order_id: o, razorpay_payment_id: p, razorpay_signature: s } = await req.json();
  const secret = process.env.RAZORPAY_KEY_SECRET;
  const expected = Buffer.from(createHmac("sha256", secret || "").update(`${o}|${p}`).digest("hex"));
  const got = Buffer.from(String(s));
  const ok = !!secret && expected.length === got.length && timingSafeEqual(expected, got);
  if (ok) {
    try {
      await (await db()).collection("donations").updateOne({ orderId: o }, { $set: { status: "paid", paymentId: p, paidAt: new Date() } });
    } catch (e) { console.error(e); }
  }
  return NextResponse.json({ ok }, { status: ok ? 200 : 400 });
}
