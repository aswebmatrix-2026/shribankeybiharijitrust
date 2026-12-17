import { NextResponse } from "next/server";
import { sign } from "@/lib/cloudinary";

export async function POST() {
  try { return NextResponse.json(sign({ folder: "sbbt/images" })); }
  catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 500 }); }
}
