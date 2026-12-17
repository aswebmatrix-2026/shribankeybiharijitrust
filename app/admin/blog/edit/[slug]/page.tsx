import { notFound } from "next/navigation";
import SeoForm from "@/components/admin/SeoForm";
import { getPostBySlug } from "@/lib/blog";

export default async function Edit({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPostBySlug((await params).slug, true);
  if (!post) notFound();
  return <SeoForm initial={post} />;
}
