import type { Metadata } from "next";
import { TRUST } from "@/lib/config";

export const metadata: Metadata = { title: "Privacy Policy", description: "Privacy policy of Shri Bankey Bihari Trust." };

export default function PrivacyPage() {
  return (
    <main className="legal">
      <span className="eyebrow">Legal</span>
      <h1 className="section-title gold-text">Privacy Policy</h1>
      <p>{TRUST.name} aapki personal jaankari ka samman karta hai. Donation aur contact ke samay di gayi jaankari sirf seva aur receipt ke liye upyog hogi.</p>
      <p>Is policy ko apni kanooni jaroorat ke anusaar review karke final text yahan dalein.</p>
    </main>
  );
}
