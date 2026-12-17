"use client";
import { useState } from "react";
import { DONATION_AMOUNTS, TRUST } from "@/lib/config";

export default function Donation() {
  const [amount, setAmount] = useState<number | null>(1001);
  const [custom, setCustom] = useState("");

  const finalAmount = custom ? Number(custom) : amount ?? 0;

  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const pay = async () => {
    setBusy(true); setStatus("");
    try {
      const res = await fetch("/api/razorpay/order", { method: "POST", body: JSON.stringify({ amount: finalAmount }) });
      const order = await res.json();
      if (!res.ok) throw new Error(order.error);
      const w = window as any;
      if (!w.Razorpay) await new Promise((ok, no) => {
        const el = document.createElement("script");
        el.src = "https://checkout.razorpay.com/v1/checkout.js";
        el.onload = ok; el.onerror = () => no(new Error("Razorpay load nahi hua"));
        document.body.appendChild(el);
      });
      new w.Razorpay({
        key: order.key, order_id: order.orderId, amount: order.amount, currency: "INR",
        name: TRUST.name, description: "Seva Daan", theme: { color: "#E87516" },
        handler: async (r: object) => {
          const v = await fetch("/api/razorpay/verify", { method: "POST", body: JSON.stringify(r) });
          setStatus(v.ok ? "Aapka daan mil gaya. Dhanyavaad, Radhe Radhe!" : "Payment verify nahi hua. Trust se sampark karein.");
        },
      }).open();
    } catch (e) { setStatus((e as Error).message); }
    setBusy(false);
  };

  const upiLink = `upi://pay?pa=${encodeURIComponent(TRUST.upiId)}&pn=${encodeURIComponent(
    TRUST.payeeName
  )}&am=${finalAmount}&cu=INR&tn=${encodeURIComponent("Seva Daan")}`;

  return (
    <section className="section donate" id="donate">
      <span className="eyebrow">Donate</span>
      <h2 className="section-title gold-text">BE A PART OF SOMETHING DIVINE.</h2>
      <p className="lead" style={{ margin: "0 auto" }}>
        Your contribution can help spread kindness, compassion and meaningful service.
      </p>

      <div className="amounts">
        {DONATION_AMOUNTS.map((a) => (
          <button
            key={a}
            className={`amount-btn ${!custom && amount === a ? "active" : ""}`}
            onClick={() => {
              setAmount(a);
              setCustom("");
            }}
          >
            ₹{a.toLocaleString("en-IN")}
          </button>
        ))}
        <input
          className="custom-input"
          placeholder="Custom ₹"
          inputMode="numeric"
          value={custom}
          onChange={(e) => setCustom(e.target.value.replace(/\D/g, ""))}
        />
      </div>

      <button type="button" className="btn btn-gold" style={{ marginTop: 10 }} disabled={busy || finalAmount < 1} onClick={pay}>
        Donate ₹{finalAmount.toLocaleString("en-IN")}
      </button>
      <p role="status">{status}</p>
      <p><a href={upiLink}>Ya seedha UPI app se bhejein</a></p>

      <div className="bank-box">
        <p><strong>UPI ID:</strong> {TRUST.upiId}</p>
        <p><strong>Account Name:</strong> {TRUST.bank.accountName}</p>
        <p><strong>Account No:</strong> {TRUST.bank.accountNumber}</p>
        <p><strong>IFSC:</strong> {TRUST.bank.ifsc}</p>
        <p><strong>Bank:</strong> {TRUST.bank.bankName}</p>
      </div>
    </section>
  );
}
