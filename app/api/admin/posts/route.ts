import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getPostBySlug, type Post } from "@/lib/blog";

const valid = (s: unknown): s is string => typeof s === "string" && /^[a-z0-9\u0900-\u097F-]+$/.test(s);
const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  const { post, oldSlug } = (await req.json()) as { post: Post; oldSlug?: string };
  if (!post.title || !post.body || !valid(post.slug)) return fail("Title, slug aur content zaroori hain");
  if (post.slug !== oldSlug && (await getPostBySlug(post.slug, true))) return fail("Yeh slug pehle se hai");
  try {
    const posts = (await db()).collection<Post>("posts");
    await posts.createIndex({ slug: 1 }, { unique: true });
    await posts.replaceOne({ slug: post.slug }, post, { upsert: true });
    if (valid(oldSlug) && oldSlug !== post.slug) await posts.deleteOne({ slug: oldSlug });
  } catch (e) { return fail((e as Error).message, 500); }
  return NextResponse.json({ ok: true, slug: post.slug });
}

export async function DELETE(req: Request) {
  const { slug } = await req.json();
  if (!valid(slug)) return fail("Galat slug");
  try { await (await db()).collection("posts").deleteOne({ slug }); } catch (e) { return fail((e as Error).message, 500); }
  return NextResponse.json({ ok: true });
}
