"use client";
import { useState } from "react";
import { DONATION_AMOUNTS, TRUST } from "@/lib/config";

export default function Donation() {
  const [amount, setAmount] = useState<number | null>(1001);
  const [custom, setCustom] = useState("");

  const finalAmount = custom ? Number(custom) : amount ?? 0;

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

      <a href={upiLink} className="btn btn-gold" style={{ marginTop: 10 }}>
        Donate ₹{finalAmount.toLocaleString("en-IN")} via UPI
      </a>

      <div className="bank-box">
        <p><strong>UPI ID:</strong> {TRUST.upiId}</p>
        <p><strong>Account Name:</strong> {TRUST.bank.accountName}</p>
        <p><strong>Account No:</strong> {TRUST.bank.accountNumber}</p>
        <p><strong>IFSC:</strong> {TRUST.bank.ifsc}</p>
        <p><strong>Bank:</strong> {TRUST.bank.bankName}</p>
        <p style={{ opacity: 0.6, marginTop: 10 }}>
          Payment gateway (Razorpay / Cashfree) integration ke liye server route banaye aur yahan replace karein.
        </p>
      </div>
    </section>
  );
}
