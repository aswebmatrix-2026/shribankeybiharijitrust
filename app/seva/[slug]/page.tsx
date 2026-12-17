import { notFound } from "next/navigation";
import ContentPage, { meta } from "@/components/ContentPage";
import { PAGES } from "@/lib/pages";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(PAGES).filter((k) => k.startsWith("/seva/")).map((k) => ({ slug: k.split("/")[2] })); }
export async function generateMetadata({ params }: Props) { return meta(`/seva/${(await params).slug}`); }
export default async function Page({ params }: Props) {
  const path = `/seva/${(await params).slug}`;
  if (!PAGES[path]) notFound();
  return <ContentPage path={path} />;
}
