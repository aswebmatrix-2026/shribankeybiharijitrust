
export type Info = {
  title: string;
  keywords: string[];
  desc: string;
  h1: string;
  answer: string;
  sections: string[][];
  faqs: string[][];
};

export const PAGES: Record<string, Info> = {
  "/about": {
    title: "About Us – Shri Bankey Bihari Trust, Vrindavan",
    keywords: [
      "NGO in Vrindavan",
      "Vrindavan charitable trust",
      "charity in Vrindavan"
    ],
    desc: "Learn about Shri Bankey Bihari Trust, our values, charitable initiatives, and commitment to serving humanity through compassion and selfless service.",
    h1: "About Shri Bankey Bihari Trust",
    answer:
      "Shri Bankey Bihari Trust is a service-oriented charitable organization inspired by the spiritual values of Vrindavan. Our mission focuses on food distribution, education, healthcare assistance, and community welfare to support those in need.",
    sections: [
      [
        "Our Core Values",
        "Our work is guided by four fundamental values: Service, Truth, Dedication, and Equality. We believe that compassion and assistance should be extended to everyone without discrimination."
      ],
      [
        "From Devotion to Service",
        "In Vrindavan, devotion and selfless service go hand in hand. Inspired by this spirit, we strive to ensure that every contribution reaches individuals and families who genuinely need support."
      ]
    ],
    faqs: [
      [
        "How can I contact Shri Bankey Bihari Trust?",
        "You can contact our team through the email address or phone number provided on our Contact page."
      ]
    ]
  },

  "/mission": {
    title: "Our Mission – Devotion, Compassion & Social Welfare",
    keywords: [
      "Vrindavan social service mission",
      "social welfare trust in Vrindavan"
    ],
    desc: "Discover our mission to promote devotion, compassion, and social welfare through meaningful charitable initiatives.",
    h1: "Our Mission",
    answer:
      "Our mission is to transform devotion into meaningful service by providing food to the hungry, educational opportunities to children, and healthcare assistance to those in need.",
    sections: [
      [
        "Spiritual Devotion",
        "We encourage spiritual growth and devotion through bhajans, kirtans, religious discourses, and satsang gatherings."
      ],
      [
        "Humanity and Compassion",
        "We promote humanity through food distribution initiatives, healthcare assistance, and support for underprivileged individuals."
      ],
      [
        "Social Welfare",
        "We work towards community development by supporting education, distributing clothing, and providing essential relief materials to those in need."
      ]
    ],
    faqs: [
      [
        "How can I become part of our mission?",
        "You can contribute by making a donation, volunteering your time, or sharing your professional skills to support our charitable initiatives."
      ]
    ]
  },

  "/donate": {
    title: "Donate in Vrindavan Online – UPI & Bank Transfer",
    keywords: [
      "donation in Vrindavan",
      "online donation in Vrindavan",
      "food donation in Vrindavan"
    ],
    desc: "Support charitable initiatives in Vrindavan through secure UPI or bank transfers. Your contribution can help support food distribution, education, healthcare, and community welfare.",
    h1: "Support Our Mission Through Donations",
    answer:
      "You can support Shri Bankey Bihari Trust through UPI or bank transfers. Your contribution can help strengthen our initiatives in food distribution, education, healthcare assistance, and social welfare.",
    sections: [
      [
        "Before Making a Donation",
        "Please verify that the beneficiary name is Shri Bankey Bihari Trust before completing your transaction. Keep your transaction ID or payment reference number for future verification."
      ],
      [
        "Donation Receipt",
        "To request a donation receipt, please share your transaction ID, full name, and contact details with our team."
      ]
    ],
    faqs: [
      [
        "Are donations eligible for an 80G tax deduction?",
        "Please contact the trust to verify its current 80G registration and eligibility before claiming any tax deduction."
      ],
      [
        "What is the minimum donation amount?",
        "You may contribute any amount according to your willingness and capacity. Every contribution towards our charitable initiatives is appreciated."
      ]
    ]
  },

  "/contact": {
    title: "Contact Us – Shri Bankey Bihari Trust, Faridabad, Haryana",
    keywords: [
      "Shri Bankey Bihari Trust contact",
      "Vrindavan NGO contact",
      "charitable trust contact in Faridabad"
    ],
    desc: "Get in touch with Shri Bankey Bihari Trust, based in Faridabad, Haryana. Contact us for donations, volunteering opportunities, charitable initiatives, and general enquiries.",
    h1: "Get in Touch With Us",
    answer:
      "Shri Bankey Bihari Trust is based in Faridabad, Haryana. For information about our charitable initiatives, donations, volunteering opportunities, or other enquiries, please contact us through our official email address or phone number.",
    sections: [],
    faqs: [
      [
        "What should I do before visiting the service centre?",
        "We recommend contacting the trust in advance to confirm the address, visiting hours, and availability of the relevant services."
      ]
    ]
  },

  "/volunteer": {
    title: "Volunteer in Vrindavan – Become a Part of Our Seva Mission",
    keywords: [
      "volunteer opportunities in Vrindavan",
      "seva in Vrindavan",
      "NGO volunteering in Vrindavan"
    ],
    desc: "Join our volunteer initiatives and contribute to food distribution, children's education, healthcare camps, and community service activities in Vrindavan.",
    h1: "Become a Volunteer",
    answer:
      "You can join our volunteering initiatives by sharing your name, city, available days, and areas of interest with our team through email. Your time, skills, and dedication can make a meaningful difference.",
    sections: [
      [
        "Volunteering Opportunities",
        "Volunteers can participate in food distribution, teaching children, organizing healthcare camps, assisting with community welfare activities, and managing religious celebrations."
      ]
    ],
    faqs: [
      [
        "Can people from other cities volunteer with the trust?",
        "Yes, individuals from other cities can express their interest in volunteering. Please contact the trust in advance to confirm available dates and arrangements."
      ]
    ]
  },

  "/seva": {
    title: "Our Seva Initiatives – Food, Education & Healthcare",
    keywords: [
      "seva in Vrindavan",
      "Annadan Seva",
      "charity in Vrindavan"
    ],
    desc: "Explore our five key areas of service, including food distribution, education, healthcare assistance, community welfare, and spiritual activities.",
    h1: "Our Five Pillars of Seva",
    answer:
      "Shri Bankey Bihari Trust is committed to serving society through five key areas: Annadan (food distribution), education, healthcare assistance, community welfare, and spiritual activities.",
    sections: [],
    faqs: [
      [
        "How can I choose a seva initiative to support?",
        "You can explore our individual seva pages and choose the initiative that aligns with your interests. Every contribution helps support our mission of serving humanity."
      ]
    ]
  },

  "/gallery": {
    title: "Gallery – Seva Activities & Events in Vrindavan",
    keywords: [
      "Vrindavan seva photos",
      "Annadan Seva photos in Vrindavan",
      "Vrindavan charitable activities gallery"
    ],
    desc: "Explore photographs capturing our food distribution initiatives, spiritual gatherings, healthcare camps, charitable activities, and festive celebrations.",
    h1: "Glimpses of Our Seva Activities",
    answer:
      "Our gallery showcases moments from the charitable initiatives, community service activities, spiritual gatherings, and festive celebrations associated with Shri Bankey Bihari Trust.",
    sections: [],
    faqs: []
  },

  "/events": {
    title: "Events in Vrindavan – Janmashtami, Holi & Annadan Seva",
    keywords: [
      "Janmashtami celebrations in Vrindavan",
      "Holi celebrations in Vrindavan",
      "Bhandara in Vrindavan"
    ],
    desc: "Discover spiritual celebrations, religious gatherings, food distribution programmes, and community service events organized by Shri Bankey Bihari Trust.",
    h1: "Events and Spiritual Celebrations",
    answer:
      "Our regular activities include daily food distribution initiatives and Sunday educational sessions. We also recognize important spiritual occasions such as Janmashtami and Holi, which are traditionally celebrated during Bhadrapada (August–September) and Phalguna (February–March), respectively.",
    sections: [
      [
        "Before Attending an Event",
        "Please contact the trust to confirm the event date, schedule, and venue before visiting. Vrindavan can experience significant crowds during major religious festivals, so advance planning is recommended."
      ]
    ],
    faqs: [
      [
        "When is Janmashtami celebrated?",
        "Janmashtami is celebrated on Krishna Paksha Ashtami in the Hindu month of Bhadrapada, usually during August or September. The exact Gregorian date varies each year."
      ]
    ]
  },

  "/seva/annadan": {
    title: "Annadan Seva in Vrindavan – Food Distribution & Bhandara",
    keywords: [
      "Annadan Seva in Vrindavan",
      "food donation in Vrindavan",
      "Bhandara in Vrindavan"
    ],
    desc: "Support Annadan Seva in Vrindavan by helping provide freshly prepared meals to underprivileged individuals and families in need.",
    h1: "Annadan Seva – Serving Food with Compassion",
    answer:
      "The objective of Shri Bankey Bihari Trust's Annadan Seva is to support individuals and families in need through the distribution of freshly prepared meals. We believe that providing food is one of the most meaningful ways to serve humanity.",
    sections: [
      [
        "Sponsor a Bhandara",
        "You can support a food distribution programme on special occasions such as birthdays, anniversaries, or memorial days. Please contact the trust in advance to discuss the arrangements and availability."
      ]
    ],
    faqs: [
      [
        "How can I contribute to Annadan Seva?",
        "You can support Annadan Seva through UPI or bank transfers, sponsor a food distribution programme, or participate as a volunteer."
      ]
    ]
  },

  "/seva/education": {
    title: "Education Seva in Vrindavan – Supporting Children's Education",
    keywords: [
      "education donation in Vrindavan",
      "NGO for children in Vrindavan",
      "children education charity Vrindavan"
    ],
    desc: "Support education initiatives in Vrindavan by helping underprivileged children access learning resources, educational guidance, and value-based learning.",
    h1: "Education Seva – Empowering Children Through Education",
    answer:
      "The objective of Shri Bankey Bihari Trust's Education Seva is to support underprivileged children through educational assistance, learning opportunities, and value-based education. We believe that education can create opportunities for a better future.",
    sections: [
      [
        "How You Can Help",
        "You can contribute by providing books, notebooks, stationery, educational materials, or your time and knowledge as a volunteer teacher."
      ]
    ],
    faqs: [
      [
        "How can I support Education Seva?",
        "You can contribute through UPI or bank transfers, donate educational materials, or volunteer your time to help children with their studies."
      ]
    ]
  },

  "/seva/medical": {
    title: "Medical Seva in Vrindavan – Healthcare & Medical Assistance",
    keywords: [
      "medical camps in Vrindavan",
      "medical donation in Vrindavan",
      "healthcare assistance NGO Vrindavan"
    ],
    desc: "Support Medical Seva in Vrindavan through healthcare assistance, medical camps, and support for essential medicines for individuals in need.",
    h1: "Medical Seva – Caring for Health and Humanity",
    answer:
      "The objective of Shri Bankey Bihari Trust's Medical Seva is to support individuals in need through healthcare assistance, medical camps, and help with essential medicines. Our aim is to make basic healthcare support more accessible to underserved communities.",
    sections: [
      [
        "How You Can Help",
        "Qualified doctors, healthcare professionals, and volunteers can contribute their time and expertise by participating in medical camps and healthcare initiatives."
      ]
    ],
    faqs: [
      [
        "How can I contribute to Medical Seva?",
        "You can support medical initiatives through UPI or bank transfers, contribute essential medical supplies where appropriate, or volunteer your professional services."
      ]
    ]
  },

  "/seva/community-welfare": {
    title: "Clothing & Blanket Donation in Vrindavan – Community Welfare",
    keywords: [
      "blanket donation in Vrindavan",
      "clothes donation in Vrindavan",
      "winter relief donation Vrindavan"
    ],
    desc: "Support clothing and blanket distribution initiatives in Vrindavan by helping provide essential clothing, winter blankets, and relief materials to people in need.",
    h1: "Clothing & Blanket Seva – Supporting Those in Need",
    answer:
      "The objective of Shri Bankey Bihari Trust's Clothing and Blanket Seva is to support underprivileged individuals and families through the distribution of clothing, winter blankets, and essential relief materials.",
    sections: [
      [
        "Winter Relief Initiatives",
        "You can support winter relief programmes by contributing clean, usable clothing and blankets. Please contact the trust beforehand to confirm current requirements and distribution arrangements."
      ]
    ],
    faqs: [
      [
        "How can I contribute to Clothing and Blanket Seva?",
        "You can contribute through UPI or bank transfers, donate suitable clothing and blankets, or volunteer during distribution activities."
      ]
    ]
  },

  "/seva/spiritual": {
    title: "Kirtan & Satsang in Vrindavan – Spiritual Gatherings",
    keywords: [
      "Kirtan in Vrindavan",
      "Satsang in Vrindavan",
      "spiritual gatherings Vrindavan"
    ],
    desc: "Discover spiritual initiatives in Vrindavan, including devotional kirtans, religious discourses, satsang gatherings, and community celebrations.",
    h1: "Kirtan & Satsang – Spreading Devotion and Positivity",
    answer:
      "The objective of Shri Bankey Bihari Trust's Kirtan and Satsang initiatives is to encourage spiritual awareness and devotion through devotional singing, religious discourses, and satsang gatherings.",
    sections: [
      [
        "How to Participate",
        "Individuals interested in attending or supporting our spiritual gatherings can contact the trust to enquire about upcoming programmes, schedules, and participation arrangements."
      ]
    ],
    faqs: [
      [
        "How can I support Kirtan and Satsang activities?",
        "You can contribute through UPI or bank transfers, volunteer during spiritual gatherings, or help with the organization of devotional programmes."
      ]
    ]
  }
};
