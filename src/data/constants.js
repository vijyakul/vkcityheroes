/* =====================================================================
   DATA LAYER — swap this block for a fetch("/api/services") etc later.
   Keeping everything here as plain JSON-shaped arrays makes it trivial
   to hydrate from a real backend without touching any component.
   Palette derived straight from the VK CityHeros logo:
   navy #0e1826 / #152539, orange #f2811d, green #3fae49
===================================================================== */

export const SERVICES = [
  { id: "plumbing",     name: "Plumbing",              nameHi: "प्लंबिंग",              icon: "wrench", count: 2340 },
  { id: "electrical",   name: "Electrical",             icon: "zap",    nameHi: "इलेक्ट्रिकल",           count: 3110 },
  { id: "carpentry",    name: "Carpentry",              nameHi: "बढ़ईगीरी",              icon: "hammer", count: 1860 },
  { id: "painting",     name: "Painting",               nameHi: "पेंटिंग",               icon: "paint",  count: 1420 },
  { id: "construction", name: "Construction & Masonry", nameHi: "निर्माण व राजगीरी",     icon: "brick",  count: 2780 },
  { id: "ac_repair",    name: "AC & Appliance Repair",  nameHi: "एसी व उपकरण मरम्मत",    icon: "ac",     count: 1590 },
  { id: "welding",      name: "Welding & Metal Work",   nameHi: "वेल्डिंग व धातु कार्य", icon: "weld",   count: 960 },
  { id: "cleaning",     name: "Home Cleaning",          nameHi: "घर की सफाई",            icon: "clean",  count: 2050 },
];

export const HEROES = [
  { id: 1, name: "Ramesh Yadav", role: "Master Electrician",   roleHi: "मास्टर इलेक्ट्रीशियन", city: "Delhi NCR", rating: 4.9, jobs: 380, initials: "RY" },
  { id: 2, name: "Suresh Pawar", role: "Senior Plumber",       roleHi: "सीनियर प्लंबर",         city: "Pune",      rating: 4.8, jobs: 512, initials: "SP" },
  { id: 3, name: "Anita Devi",   role: "Expert Painter",       roleHi: "एक्सपर्ट पेंटर",         city: "Lucknow",   rating: 5.0, jobs: 214, initials: "AD" },
  { id: 4, name: "Karan Mehta",  role: "Construction Foreman", roleHi: "कंस्ट्रक्शन फोरमैन",    city: "Ahmedabad", rating: 4.7, jobs: 640, initials: "KM" },
];

export const TESTIMONIALS = [
  { id: 1, quote: "Found a verified plumber in 20 minutes flat — leak fixed same day.", name: "Priya Sharma", role: "Homeowner, Mumbai" },
  { id: 2, quote: "Steady work, fair rates, zero agent cut. This app changed my month.", name: "Manoj Kumar", role: "Electrician, Jaipur" },
  { id: 3, quote: "Booked my full home paint job end-to-end. Transparent pricing throughout.", name: "Rohit Verma", role: "Homeowner, Bengaluru" },
];

export const STATS = [
  { label: "VERIFIED HEROES", value: 12400, suffix: "+" },
  { label: "CITIES COVERED", value: 48, suffix: "" },
  { label: "JOBS COMPLETED", value: 96000, suffix: "+" },
  { label: "AVG RATING", value: 4.8, suffix: "", decimal: true },
];

export const STEPS_CUSTOMER = [
  { en: ["Search & Compare", "Tell us the job and your city. Browse verified heroes with ratings and rates."], hi: ["खोजें व तुलना करें", "काम और अपना शहर बताएं। रेटिंग व दरों के साथ वेरिफाइड हीरोज़ देखें।"] },
  { en: ["Book Instantly", "Chat, confirm the schedule and price — no middlemen involved."], hi: ["तुरंत बुक करें", "चैट करें, समय व कीमत तय करें — कोई बिचौलिया नहीं।"] },
  { en: ["Rate & Relax", "Job done right. Rate your hero and help build a trusted community."], hi: ["रेट करें व निश्चिंत रहें", "काम सही तरीके से पूरा। अपने हीरो को रेट करें।"] },
];

export const STEPS_WORKER = [
  { en: ["Build Your Profile", "Add your skills, experience and the areas you serve."], hi: ["प्रोफाइल बनाएं", "अपना हुनर, अनुभव और सेवा क्षेत्र जोड़ें।"] },
  { en: ["Get Verified", "Pass ID, skill and background checks to earn the trust badge."], hi: ["वेरिफाइड बनें", "भरोसा बैज पाने के लिए जांच पास करें।"] },
  { en: ["Get Hired", "Receive job requests directly and grow job by job."], hi: ["काम पाएं", "सीधे काम के अनुरोध पाएं और अपनी पहचान बढ़ाएं।"] },
];

export const TRUST_POINTS = [
  { icon: "badge",  en: ["ID Verification", "Every hero submits government ID before joining."], hi: ["आईडी सत्यापन", "हर हीरो सरकारी आईडी जमा करता है।"] },
  { icon: "file",   en: ["Skill Assessment", "Trade-specific tests confirm real competence."], hi: ["हुनर परीक्षण", "ट्रेड-विशेष परीक्षण दक्षता की पुष्टि करते हैं।"] },
  { icon: "shield", en: ["Background Check", "Police verification, done once, trusted always."], hi: ["बैकग्राउंड जांच", "पुलिस सत्यापन — एक बार, हमेशा भरोसा।"] },
];

export const TRUST_BADGES = [
  { icon: "badge",  en: "ID Verified",       hi: "आईडी वेरिफाइड" },
  { icon: "file",   en: "Skill Tested",      hi: "हुनर परखा" },
  { icon: "shield", en: "BG Checked",        hi: "बैकग्राउंड चेक" },
  { icon: "star",   en: "Community Rated",   hi: "समुदाय रेटेड" },
];

export const FOOTER_COLUMNS = [
  { h: "Company",         hHi: "कंपनी",           links: [["About Us", "हमारे बारे में"], ["Careers", "करियर"], ["Contact", "संपर्क"]] },
  { h: "For Customers",   hHi: "ग्राहकों के लिए",  links: [["Find Heroes", "हीरो खोजें"], ["Categories", "श्रेणियाँ"], ["How it Works", "कैसे काम करता है"]] },
  { h: "For Heroes",      hHi: "हीरोज़ के लिए",   links: [["Join as a Hero", "हीरो बनें"], ["Verification", "सत्यापन"], ["Support", "सहायता"]] },
];

export const STRINGS = {
  en: {
    nav: ["Home", "Categories", "How it Works", "Heroes", "Contact"],
    joinHero: "Join as Hero", findHero: "Find a Hero",
    heroEyebrow: "VIJAYKUL CITYHEROS",
    heroTitle: ["Skilled Hands.", "Real Heroes.", "Better Cities."],
    heroLede: "Find verified plumbers, electricians, carpenters and every skilled worker your city needs — or become the hero someone's looking for.",
    searchPh: "What do you need? (e.g. Electrician)", cityPh: "Your city", search: "Search",
    catEyebrow: "WHAT YOU NEED", catTitle: "Every Skill Your City Runs On", catSub: "Eight core trades, thousands of verified hands.",
    heroesLabel: "Heroes",
    hiwEyebrow: "SIMPLE PROCESS", hiwTitle: "From Search to Solved",
    trustEyebrow: "WHY TRUST US", trustTitle: "Verified. Background-Checked. Accountable.",
    testiEyebrow: "REAL STORIES", testiTitle: "What the City Says",
    ctaTitle: "Your City Needs Its Next Hero.", ctaSub: "Join thousands of skilled professionals building trust, one job at a time.",
    profile: "Profile", hireNow: "Hire Now", jobs: "jobs",
    forCustomers: "For Customers", forHeroes: "For Heroes",
    meetHeroes: "MEET THE HEROES", meetHeroesTitle: "Trusted Names, Verified Skills",
    verifiedBadge: "CityHeros Verified", verifiedSub: "Awarded only after all checks pass",
    footerTag: "We connect verified skilled workers with the people who need them — fairly, transparently, on both sides.",
    rights: "All rights reserved.", tagline: "Skilled Hands. Real Heroes. Better Cities.",
  },
  hi: {
    nav: ["होम", "श्रेणियाँ", "कैसे काम करता है", "हीरोज़", "संपर्क"],
    joinHero: "हीरो बनें", findHero: "हीरो खोजें",
    heroEyebrow: "विजयकुल सिटी हीरोज़",
    heroTitle: ["कुशल हाथ।", "असली हीरो।", "बेहतर शहर।"],
    heroLede: "अपने शहर के लिए वेरिफाइड प्लंबर, इलेक्ट्रीशियन, बढ़ई और हर हुनरमंद कारीगर खोजें — या खुद वह हीरो बनें जिसकी किसी को तलाश है।",
    searchPh: "आपको क्या चाहिए? (जैसे इलेक्ट्रीशियन)", cityPh: "आपका शहर", search: "खोजें",
    catEyebrow: "आपको क्या चाहिए", catTitle: "हर हुनर जो आपके शहर को चलाता है", catSub: "आठ मुख्य ट्रेड, हज़ारों वेरिफाइड हाथ।",
    heroesLabel: "हीरोज़",
    hiwEyebrow: "आसान प्रक्रिया", hiwTitle: "खोज से समाधान तक",
    trustEyebrow: "हम पर भरोसा क्यों करें", trustTitle: "वेरिफाइड। बैकग्राउंड-चेक्ड। जवाबदेह।",
    testiEyebrow: "असली कहानियाँ", testiTitle: "शहर क्या कहता है",
    ctaTitle: "आपके शहर को अपना अगला हीरो चाहिए।", ctaSub: "हजारों हुनरमंद पेशेवरों के साथ जुड़ें जो एक-एक काम से भरोसा बना रहे हैं।",
    profile: "प्रोफाइल", hireNow: "बुक करें", jobs: "काम",
    forCustomers: "ग्राहकों के लिए", forHeroes: "हीरोज़ के लिए",
    meetHeroes: "हीरोज़ से मिलें", meetHeroesTitle: "भरोसेमंद नाम, वेरिफाइड हुनर",
    verifiedBadge: "सिटी हीरोज़ वेरिफाइड", verifiedSub: "सभी जांच पास करने पर ही मिलता है",
    footerTag: "हम वेरिफाइड हुनरमंद कारीगरों को उन लोगों से जोड़ते हैं जिन्हें उनकी जरूरत है।",
    rights: "सर्वाधिकार सुरक्षित।", tagline: "कुशल हाथ। असली हीरो। बेहतर शहर।",
  },
};

/* Brand tokens — pulled straight from the VK CityHeros logo artwork */
export const THEME = {
  navyDeep: "#0e1826",
  navyPlate: "#152539",
  navyCard: "#1b2f47",
  orange: "#f2811d",
  orangeLight: "#f9a24b",
  gold: "#f9c569",
  green: "#3fae49",
  waterBlue: "#2e9de0",
};
