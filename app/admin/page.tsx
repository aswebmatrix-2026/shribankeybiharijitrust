import Link from "next/link";
import { getPosts } from "@/lib/blog";
import { db, hasDb } from "@/lib/db";
import { DeleteButton, LogoutButton } from "@/components/admin/PostActions";

export const dynamic = "force-dynamic";

export default async function Admin() {
  const posts = await getPosts(true);
  let donations: { orderId: string; amount: number; status: string; createdAt: Date }[] = [];
  let dbError = hasDb() ? "" : "MONGODB_URI set nahi hai";
  if (hasDb()) {
    try {
      donations = await (await db()).collection<(typeof donations)[number]>("donations").find().sort({ createdAt: -1 }).limit(50).toArray();
    } catch (e) { console.error(e); dbError = "Database se connect nahi ho paya"; }
  }
  return (
    <div className="admin">
      <h1 className="section-title gold-text">Blog Posts</h1>
      <p className="row-actions"><Link className="btn btn-gold" href="/admin/blog/new">New post</Link><LogoutButton /></p>
      {posts.map((p) => (
        <div key={p.slug} className="row-actions">
          <span style={{ flex: 1 }}>{p.title}{p.draft ? " (draft)" : ""}</span>
          <Link className="btn" href={`/admin/blog/edit/${p.slug}`}>Edit</Link>
          <DeleteButton slug={p.slug} />
        </div>
      ))}
      <h2 className="section-title">Donations</h2>
      {dbError && <p role="alert">{dbError}</p>}
      {donations.map((d) => (
        <div key={d.orderId} className="row-actions">
          <span style={{ flex: 1 }}>{d.createdAt.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</span>
          <span>₹{d.amount.toLocaleString("en-IN")}</span>
          <span>{d.status === "paid" ? "Paid" : "Pending"}</span>
        </div>
      ))}
    </div>
  );
}
