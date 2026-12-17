import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  const { amount } = await req.json();
  const { RAZORPAY_KEY_ID: id, RAZORPAY_KEY_SECRET: secret } = process.env;
  if (!id || !secret) return NextResponse.json({ error: "Online payment abhi set up nahi hai" }, { status: 500 });
  if (!Number.isInteger(amount) || amount < 1 || amount > 500000) return NextResponse.json({ error: "₹1 se ₹5,00,000 ke beech amount daalein" }, { status: 400 });
  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Basic " + Buffer.from(`${id}:${secret}`).toString("base64") },
    body: JSON.stringify({ amount: amount * 100, currency: "INR", receipt: `daan_${Date.now()}` }),
  });
  if (!res.ok) return NextResponse.json({ error: "Payment shuru nahi ho paya, dobara try karein" }, { status: 502 });
  const order = await res.json();
  try {
    await (await db()).collection("donations").insertOne({ orderId: order.id, amount, status: "created", createdAt: new Date() });
  } catch (e) { console.error(e); }
  return NextResponse.json({ key: id, orderId: order.id, amount: order.amount });
}
