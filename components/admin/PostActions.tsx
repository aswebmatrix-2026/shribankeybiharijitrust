"use client";
export function DeleteButton({ slug }: { slug: string }) {
  return <button className="btn" onClick={async () => {
    if (!confirm("Post delete karein?")) return;
    const res = await fetch("/api/admin/posts", { method: "DELETE", body: JSON.stringify({ slug }) });
    if (res.ok) location.reload(); else alert((await res.json()).error);
  }}>Delete</button>;
}
export function LogoutButton() {
  return <button className="btn" onClick={async () => { await fetch("/api/auth", { method: "DELETE" }); location.href = "/admin/login"; }}>Log out</button>;
}
