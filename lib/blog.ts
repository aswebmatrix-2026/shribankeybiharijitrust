import { TRUST } from "./config";
import { db, hasDb } from "./db";

export type Faq = { question: string; answer: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  coverGradient: string;
  body: string; // HTML
  category?: string;
  tags?: string[];
  cover?: string;
  draft?: boolean;
  seo: {
    metaTitle: string;
    metaDescription: string;
    metaKeywords: string[];
    canonical?: string;
  };
  geo: { city: string; region: string; regionCode: string };
  aeoAnswer: string;
  faqs: Faq[];
  og: { title: string; description: string; image: string };
};

export const posts: Post[] = [
  { slug: "vrindavan-mein-daan-kaise-karein", title: "Vrindavan Mein Daan Kaise Karein", excerpt: "Pehle seva chunein, sanstha ke registration aur payee name ki jaanch karein, phir UPI ya bank transfer se Donate Now aur receipt lein.", author: "Trust Team", publishedAt: "2026-12-17", coverGradient: "linear-gradient(135deg,#E87516,#581D17)",
    body: `<h2>Daan se pehle jaanch</h2><p>Registration, 80G certificate aur payee name poochhein.</p><h2>Daan ke prakar</h2><p>Ann, vastra, shiksha samagri, dhan ya apna samay.</p><p><a href="/donate">Daan page</a></p>`, seo: { metaTitle: "Vrindavan Mein Daan Kaise Karein", metaDescription: "Pehle seva chunein, sanstha ke registration aur payee name ki jaanch karein, phir UPI ya bank transfer se Donate Now aur receipt lein.", metaKeywords: ["donation in vrindavan"] },
    geo: { city: TRUST.city, region: TRUST.region, regionCode: TRUST.regionCode }, aeoAnswer: "Pehle seva chunein, sanstha ke registration aur payee name ki jaanch karein, phir UPI ya bank transfer se Donate Now aur receipt lein.",
    faqs: [{ question: "Vrindavan Mein Daan Kaise Karein?", answer: "Pehle seva chunein, sanstha ke registration aur payee name ki jaanch karein, phir UPI ya bank transfer se Donate Now aur receipt lein." }], og: { title: "Vrindavan Mein Daan Kaise Karein", description: "Pehle seva chunein, sanstha ke registration aur payee name ki jaanch karein, phir UPI ya bank transfer se Donate Now aur receipt lein.", image: "/og-home.jpg" } },
  { slug: "annadan-ka-mahatva", title: "Annadan Ka Mahatva", excerpt: "Annadan yaani bhookhe ko bhojan dena. Bharatiya parampara mein ise mahadaan maana jaata hai.", author: "Trust Team", publishedAt: "2026-12-17", coverGradient: "linear-gradient(135deg,#E87516,#581D17)",
    body: `<h2>Kyun khaas hai</h2><p>Bhojan sabse pehli zaroorat hai aur iska asar turant hota hai.</p><h2>Kaise judein</h2><p><a href="/seva/annadan">Annadan seva</a> mein daan ya samay dein.</p>`, seo: { metaTitle: "Annadan Ka Mahatva", metaDescription: "Annadan yaani bhookhe ko bhojan dena. Bharatiya parampara mein ise mahadaan maana jaata hai.", metaKeywords: ["annadan seva"] },
    geo: { city: TRUST.city, region: TRUST.region, regionCode: TRUST.regionCode }, aeoAnswer: "Annadan yaani bhookhe ko bhojan dena. Bharatiya parampara mein ise mahadaan maana jaata hai.",
    faqs: [{ question: "Annadan Ka Mahatva?", answer: "Annadan yaani bhookhe ko bhojan dena. Bharatiya parampara mein ise mahadaan maana jaata hai." }], og: { title: "Annadan Ka Mahatva", description: "Annadan yaani bhookhe ko bhojan dena. Bharatiya parampara mein ise mahadaan maana jaata hai.", image: "/og-home.jpg" } },
  {
    slug: "vrindavan-annadan-seva",
    title: "Vrindavan Mein Annadan Seva: Bhakti Aur Karuna Ka Sangam",
    excerpt: "Vrindavan mein annadan seva kaise kaam karti hai, aur aap kaise judh sakte hain.",
    author: "Trust Team",
    publishedAt: "2026-06-01",
    coverGradient: "linear-gradient(135deg,#E87516,#581D17)",
    body: `<p>Vrindavan ki galiyon mein bhakti ke saath seva ki parampara sadiyon purani hai. Shri Bankey Bihari Trust isi parampara ko aage badhate hue nitya annadan seva karta hai.</p><p>Har din hazaron bhakt aur zarooratmand log garam bhojan prapt karte hain. Yeh seva bina kisi bhed-bhaav ke chalti hai.</p><p>Aap apne daan, samay ya swayamsevak ke roop mein is seva mein shamil ho sakte hain. Har chhota sahyog bhi kisi ke pet aur mann dono ko tript karta hai.</p>`,
    seo: {
      metaTitle: "Annadan Seva in Vrindavan | Shri Bankey Bihari Trust",
      metaDescription:
        "Vrindavan mein nitya annadan seva ke baare mein jaaniye. Daan kaise karein, swayamsevak kaise bane, aur kis tarah bhakti aur karuna ka sangam hota hai.",
      metaKeywords: ["annadan vrindavan", "bankey bihari trust", "seva vrindavan", "daan vrindavan"],
    },
    geo: { city: TRUST.city, region: TRUST.region, regionCode: TRUST.regionCode },
    aeoAnswer:
      "Shri Bankey Bihari Trust Vrindavan mein nitya annadan seva karta hai aur garam bhojan bina kisi bhed-bhaav ke vitarit karta hai. Aap UPI ya bank transfer ke zariye daan kar sakte hain, ya swayamsevak ke roop mein judh sakte hain.",
    faqs: [
      { question: "Annadan seva kab hoti hai?", answer: "Annadan seva har din chalti hai. Vishesh utsavon par vyavastha badhai jaati hai." },
      { question: "Kya daan tax-exempt hai?", answer: "Tax exemption ki jaankari ke liye trust ke registration aur 80G certificate ki jaankari website par dekhein ya sampark karein." },
    ],
    og: {
      title: "Annadan Seva in Vrindavan | Shri Bankey Bihari Trust",
      description: "Nitya annadan seva. Judiye aur bhakti ko karm mein utariye.",
      image: "/og/annadan.jpg",
    },
  },
];

// Database wali post, same slug ki built-in post ko override karti hai
export async function getPosts(includeDrafts = false): Promise<Post[]> {
  let saved: Post[] = [];
  if (hasDb()) {
    try { saved = await (await db()).collection<Post>("posts").find({}, { projection: { _id: 0 } }).toArray(); } catch (e) { console.error(e); }
  }
  const all = [...saved, ...posts.filter((p) => !saved.some((s) => s.slug === p.slug))];
  return all.filter((p) => includeDrafts || !p.draft).sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export async function getPostBySlug(slug: string, includeDrafts = false) {
  return (await getPosts(includeDrafts)).find((p) => p.slug === decodeURIComponent(slug));
}
