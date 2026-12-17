# Shri Bankey Bihari Trust – Next.js 3D Website + Blog CMS

## Setup
```bash
npm install
npm run dev
```
- http://localhost:3000 : 3D hero, GSAP storytelling, donation, gallery, events
- http://localhost:3000/blog : blog listing
- http://localhost:3000/blog/Faridabad-annadan-seva : SEO, JSON-LD, AEO, FAQ
- http://localhost:3000/admin/blog/new : SEO / GEO / AEO / OG admin form

## Before going live
1. Replace `lib/config.ts` placeholders (domain, UPI ID, bank details, phone, email).
2. Replace gradient placeholders with real photos in `public/` (use next/image).
3. Replace `components/Logo.tsx` and `app/icon.svg` with final logo.
4. Connect `lib/blog.ts` and `app/api/blog/route.ts` to a database (Prisma / Supabase).
5. Protect `/admin` with authentication.
6. Connect Razorpay / Cashfree for online donations (80G receipt).
