import { TRUST } from "./config";

export type Faq = { question: string; answer: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  coverGradient: string;
  body: string;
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
  {
    slug: "vrindavan-annadan-seva",
    title: "Vrindavan Mein Annadan Seva: Bhakti Aur Karuna Ka Sangam",
    excerpt: "Vrindavan mein annadan seva kaise kaam karti hai, aur aap kaise judh sakte hain.",
    author: "Trust Team",
    publishedAt: "2026-06-01",
    coverGradient: "linear-gradient(135deg,#E87516,#581D17)",
    body: `Vrindavan ki galiyon mein bhakti ke saath seva ki parampara sadiyon purani hai. Shri Bankey Bihari Trust isi parampara ko aage badhate hue nitya annadan seva karta hai.

Har din hazaron bhakt aur zarooratmand log garam bhojan prapt karte hain. Yeh seva bina kisi bhed-bhaav ke chalti hai.

Aap apne daan, samay ya swayamsevak ke roop mein is seva mein shamil ho sakte hain. Har chhota sahyog bhi kisi ke pet aur mann dono ko tript karta hai.`,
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

export function getPosts() {
  return [...posts].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getPostBySlug(slug: string) {
  return posts.find((p) => p.slug === slug);
}
