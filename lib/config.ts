export const TRUST = {
  name: "Shri Bankey Bihari Trust",
  hindiName: "श्री बांके बिहारी ट्रस्ट",
  url: "https://www.yourtrust.org", // TODO: apna domain
  email: "info@yourtrust.org",
  phone: "+91 00000 00000",
  city: "Vrindavan",
  region: "Uttar Pradesh",
  regionCode: "IN-UP",
  upiId: "yourtrust@upi",
  payeeName: "Shri Bankey Bihari Trust",
  bank: {
    accountName: "Shri Bankey Bihari Trust",
    accountNumber: "XXXXXXXXXXXX",
    ifsc: "XXXXXXXXX",
    bankName: "Bank Name",
  },
};

export const DONATION_AMOUNTS = [501, 1001, 2100] as const;

export const EVENTS = [
  { title: "Janmashtami Utsav", date: "Aug 2026", place: "Vrindavan", desc: "Jhanki, bhajan sandhya aur prasad vitran.", gradient: "linear-gradient(135deg,#B94C13,#581D17)" },
  { title: "Nitya Annadan", date: "Daily", place: "Seva Kendra", desc: "Har din garam bhojan ki seva.", gradient: "linear-gradient(135deg,#A77B28,#211713)" },
  { title: "Shiksha Shivir", date: "Every Sunday", place: "Community Hall", desc: "Bachchon ke liye muft padhai aur sanskar.", gradient: "linear-gradient(135deg,#E87516,#B94C13)" },
];

export const GALLERY = [
  { src: "", alt: "Temple darshan", size: "tall", gradient: "linear-gradient(160deg,#D4AF37,#581D17)" },
  { src: "", alt: "Annadan seva", size: "wide", gradient: "linear-gradient(120deg,#E87516,#211713)" },
  { src: "", alt: "Kirtan", size: "", gradient: "linear-gradient(200deg,#A77B28,#B94C13)" },
  { src: "", alt: "Medical camp", size: "", gradient: "linear-gradient(90deg,#581D17,#D4AF37)" },
  { src: "", alt: "Festival", size: "tall", gradient: "linear-gradient(140deg,#B94C13,#D4AF37)" },
];
