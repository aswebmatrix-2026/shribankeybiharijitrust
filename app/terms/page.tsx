import type { Metadata } from "next";
import { TRUST } from "@/lib/config";

export const metadata: Metadata = { title: "Terms & Conditions", description: "Terms and conditions of Shri Bankey Bihari Trust." };

export default function TermsPage() {
  return (
    <main className="legal">
      <span className="eyebrow">Legal</span>
      <h1 className="section-title gold-text">Terms & Conditions</h1>
      <p>{TRUST.name} ki website ka upyog karne se aap in shartoin se sehmat hote hain.</p>
      <p>Is text ko apne legal advisor se review karwakar final version yahan dalein.</p>
    </main>
  );
}
