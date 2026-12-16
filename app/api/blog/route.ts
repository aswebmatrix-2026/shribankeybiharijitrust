import { NextResponse } from "next/server";

// Demo validation only. Production mein Prisma / Supabase / MongoDB mein save karein.
export async function POST(req: Request) {
  const data = await req.json();

  const required = ["title", "slug", "body", "metaTitle", "metaDescription", "aeoAnswer"];
  const missing = required.filter((k) => !data[k]);
  if (missing.length) {
    return NextResponse.json({ error: `Missing: ${missing.join(", ")}` }, { status: 400 });
  }
  if (data.metaTitle.length > 60) {
    return NextResponse.json({ error: "Meta title 60 characters se zyada nahi hona chahiye" }, { status: 400 });
  }
  if (data.metaDescription.length > 160) {
    return NextResponse.json({ error: "Meta description 160 characters se zyada nahi hona chahiye" }, { status: 400 });
  }

  // TODO: await db.post.create({ data })
  return NextResponse.json({ ok: true, slug: data.slug }, { status: 201 });
}
