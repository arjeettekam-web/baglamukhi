/* ================= Site content: edit here ================= */

export type Lang = "hi" | "en";
type L<T = string> = Record<Lang, T>;

export const CONFIG = {
  pandit: { en: "Pt. Rishabh Sharma", hi: "पं. ऋषभ शर्मा" },
  temple: { en: "Maa Baglamukhi Mandir", hi: "माँ बगलामुखी मंदिर" },
  place: { en: "Nalkheda, Dist. Agar Malwa, Madhya Pradesh, India", hi: "नलखेड़ा, जिला आगर मालवा, मध्य प्रदेश" },
  phoneDisplay: "+91 91790 74823",
  phoneTel: "+919179074823",
  whatsapp: "919179074823", // country code + number, no "+"
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Maa+Baglamukhi+Mandir+Nalkheda+Agar+Malwa",
};

/* ================= SEO ================= */
// Full public URL of the site, no trailing slash. The deploy workflow sets SITE_URL from GitHub Pages;
// if you add a custom domain later, it updates automatically.
// Always https: GitHub Pages serves both, and Google should index a single version.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://baglamukhishakti.com")
  .replace(/^http:\/\//, "https://")
  .replace(/\/$/, "");

function verificationCode(raw = "") {
  const code = (/content=["']([^"']+)/.exec(raw)?.[1] ?? raw).trim();
  return /^[\w-]{20,}$/.test(code) ? code : "";
}

export const SEO = {
  hi: {
    title: "माँ बगलामुखी हवन नलखेड़ा | Baglamukhi Havan & Puja Nalkheda",
    description:
      "नलखेड़ा के माँ बगलामुखी मंदिर में पं. ऋषभ शर्मा से हवन, पूजा व अनुष्ठान बुक करें। पूजा ₹2,100 से, स्वयं आकर या ऑनलाइन। कॉल / व्हाट्सएप: 9179074823।",
  },
  en: {
    title: "Baglamukhi Havan & Puja in Nalkheda: Price & Booking",
    description:
      "Book Maa Baglamukhi havan, puja or anushthan at Nalkheda with Pt. Rishabh Sharma. Puja from ₹2,100, in person or online by live video. Call / WhatsApp 9179074823.",
  },
  keywords: [
    // English
    "Baglamukhi Havan Nalkheda",
    "Baglamukhi Puja Nalkheda",
    "Maa Baglamukhi Mandir Nalkheda",
    "Nalkheda Baglamukhi Temple",
    "Baglamukhi Temple Madhya Pradesh",
    "Baglamukhi Temple Agar Malwa",
    "Baglamukhi Havan booking",
    "Baglamukhi Puja online booking",
    "Baglamukhi Havan price",
    "Baglamukhi Havan cost Nalkheda",
    "Baglamukhi Anushthan",
    "Baglamukhi Anushthan Nalkheda",
    "Shatru Nashak Havan",
    "Shatru Nashak Puja",
    "Sarva Badha Nivaran Puja",
    "Baglamukhi Jaap",
    "Pitambara Havan",
    "Pandit in Nalkheda",
    "Nalkheda Pandit contact number",
    "Pandit Rishabh Sharma Nalkheda",
    // हिंदी
    "माँ बगलामुखी मंदिर नलखेड़ा",
    "नलखेड़ा बगलामुखी हवन",
    "बगलामुखी हवन",
    "बगलामुखी पूजा",
    "बगलामुखी अनुष्ठान",
    "बगलामुखी हवन खर्च",
    "शत्रु नाशक हवन",
    "सर्वबाधा निवारण पूजा",
    "नलखेड़ा पंडित",
    "पं. ऋषभ शर्मा नलखेड़ा",
    "आगर मालवा बगलामुखी मंदिर",
    "पीताम्बरा माँ",
  ],
  // Google Search Console "HTML tag" verification code (set as repo variable GOOGLE_SITE_VERIFICATION).
  // Accepts the code or the whole pasted <meta> tag; anything too short to be a real code is ignored.
  googleVerification: verificationCode(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION),
};

export type Puja = {
  id: string;
  icon: string;
  en: string;
  hi: string;
  price: number | null; // null = details on call
  receipt?: number;
  time?: L;
  tag: L;
  desc: L;
  points: L<string[]>;
};

export const PUJAS: Puja[] = [
  {
    id: "samanya",
    icon: "🪔",
    en: "Samanya Puja",
    hi: "सामान्य पूजा",
    price: 2100,
    receipt: 350,
    time: { en: "45 min", hi: "45 मिनट" },
    tag: { en: "Standard havan", hi: "सामान्य हवन" },
    desc: {
      en: "A 45-minute Maa Baglamukhi puja and havan at the Nalkheda temple.",
      hi: "नलखेड़ा मंदिर में माँ बगलामुखी की 45 मिनट की पूजा व हवन।",
    },
    points: {
      en: ["45-minute puja & havan", "Dakshina ₹2,100", "₹350 of this goes to the receipt"],
      hi: ["45 मिनट की पूजा व हवन", "दक्षिणा ₹2,100", "इसमें ₹350 रसीद के लगते हैं"],
    },
  },
  {
    id: "vishesh",
    icon: "🌿",
    en: "Vishesh Puja",
    hi: "विशेष पूजा",
    price: 5100,
    receipt: 500,
    time: { en: "1 hour", hi: "1 घंटा" },
    tag: { en: "For a special wish", hi: "विशेष मनोकामना हेतु" },
    desc: {
      en: "A 1-hour puja for a special wish (manokamna), performed with 21 kinds of herbs.",
      hi: "1 घंटे की पूजा जो विशेष मनोकामना के लिए की जाती है। 21 प्रकार की जड़ी-बूटियों के द्वारा आपकी पूजा होती है।",
    },
    points: {
      en: ["1-hour puja for a special manokamna", "Performed with 21 kinds of herbs", "Dakshina ₹5,100 · receipt ₹500"],
      hi: ["विशेष मनोकामना के लिए 1 घंटे की पूजा", "21 प्रकार की जड़ी-बूटियों के द्वारा पूजा", "दक्षिणा ₹5,100 · रसीद ₹500"],
    },
  },
  {
    id: "mahavishesh",
    icon: "🔱",
    en: "Maha Vishesh Puja",
    hi: "महाविशेष पूजा",
    price: 11000,
    receipt: 700,
    time: { en: "2 hours", hi: "2 घंटे" },
    tag: { en: "Removal of all obstacles", hi: "सर्वबाधा निवारण हेतु" },
    desc: {
      en: "A 2-hour puja with full vidhi-vidhan and 36 kinds of herbs, for the removal of all obstacles (sarva-badha nivaran).",
      hi: "सर्वबाधा निवारण के लिए 36 प्रकार की जड़ी-बूटियों के द्वारा विधि-विधान के साथ 2 घंटे की पूजा।",
    },
    points: {
      en: ["2-hour puja with full vidhi-vidhan", "Performed with 36 kinds of herbs", "Dakshina ₹11,000 · receipt ₹700"],
      hi: ["विधि-विधान के साथ 2 घंटे की पूजा", "36 प्रकार की जड़ी-बूटियों के द्वारा पूजा", "दक्षिणा ₹11,000 · रसीद ₹700"],
    },
  },
  {
    id: "anushthan",
    icon: "📿",
    en: "Baglamukhi Anushthan",
    hi: "बगलामुखी अनुष्ठान",
    price: null,
    tag: { en: "Details on call", hi: "जानकारी कॉल पर" },
    desc: {
      en: "For a Maa Baglamukhi anushthan, please get in touch. Pandit ji will give you full details on a call. Jai Mata Di.",
      hi: "माँ बगलामुखी अनुष्ठान के लिए आप संपर्क कर सकते हैं, कॉल द्वारा आपको अधिक जानकारी प्राप्त होगी। जय माता दी।",
    },
    points: {
      en: ["Full details on a call with Pandit ji", "Call / WhatsApp +91 91790 74823"],
      hi: ["पूरी जानकारी पंडित जी से कॉल पर", "कॉल / व्हाट्सएप +91 91790 74823"],
    },
  },
];

/*
 * Gallery: put files in /public/gallery and list them here.
 * Videos: { type: "video", src: "/gallery/clip.mp4", poster: "/gallery/clip.jpg" } (poster optional).
 */
export type Media = { type: "image" | "video"; src: string; poster?: string; en: string; hi: string };
export const GALLERY: Media[] = [
  { type: "image", src: "/gallery/maa-baglamukhi-darshan.jpg", en: "Trimukhi Maa Baglamukhi darshan, Nalkheda", hi: "त्रिमुखी माँ बगलामुखी दर्शन, नलखेड़ा" },
  { type: "image", src: "/gallery/havan.jpg", en: "Baglamukhi havan in progress at Nalkheda", hi: "नलखेड़ा में बगलामुखी हवन" },
  { type: "image", src: "/gallery/maa-shringar.jpg", en: "Maa’s shringar", hi: "माँ का श्रृंगार" },
];

export const T = {
  en: {
    tag: "Maa Baglamukhi Mandir · Nalkheda",
    wa: "WhatsApp",
    call: "Call",
    heroH: "Maa Baglamukhi Havan, Nalkheda",
    heroP: "Havan performed with full vidhi by Pt. Rishabh Sharma at Maa Baglamukhi Mandir, Nalkheda (Dist. Agar Malwa, M.P.). Call or WhatsApp directly to book.",
    explore: "See havan options",
    callNow: "Call Pandit ji",
    hint: "Drag the lotus · tap to awaken it",
    pujaH: "Havan Options",
    pujaSub: "Maa Baglamukhi havan is done in three ways. Swipe the cards, tap the front one to book.",
    bookThis: "Book this seva",
    book: "Book",
    tapBook: "Tap to book  ›",
    onCall: "Details on call",
    dakshina: "Dakshina",
    receipt: "Receipt",
    panditH: "Your Purohit",
    panditSub: "Talk to Pandit ji directly about date, muhurat and sankalp.",
    panditRole: "Purohit, Maa Baglamukhi Mandir",
    directions: "Directions",
    howH: "How it works",
    howSub: "Simple, transparent, personal.",
    s1h: "Choose & message",
    s1p: "Pick a puja and send your details on WhatsApp, or call.",
    s2h: "Sankalp & schedule",
    s2p: "Pandit ji confirms the date, muhurat and the sankalp in your name.",
    s3h: "Puja is performed",
    s3p: "The puja and havan are performed with full vidhi at the Nalkheda temple.",
    s4h: "Darshan & prasad",
    s4p: "Join in person or receive a live / recorded video.",
    galH: "Gallery",
    galSub: "Photos & videos from Nalkheda",
    aboutH: "Maa Baglamukhi Mandir, Nalkheda",
    aboutP: [
      "Maa Baglamukhi Mandir in Nalkheda (Dist. Agar Malwa, Madhya Pradesh) stands on the bank of the Lakhundar river and is revered as one of India’s main Baglamukhi siddh peeths. Maa’s three-faced (trimukhi) form is worshipped here; by tradition the temple dates to the Mahabharata era, when the Pandavas are believed to have worshipped Maa on Shri Krishna’s advice.",
      "Maa Baglamukhi, also called Pitambara, is the eighth of the ten Mahavidyas. Devotees perform Baglamukhi havan, puja, jaap and anushthan here, believing it helps overcome enemies (shatru badha), court cases and every kind of obstacle.",
      "Pt. Rishabh Sharma performs Samanya, Vishesh and Maha Vishesh havan and Baglamukhi anushthan at Nalkheda with full vidhi-vidhan, in person or online with a sankalp in your name.",
    ],
    malaH: "Digital Mala",
    malaSub: "Tap to count your jaap.",
    rounds: "Rounds completed:",
    per: "108 per round",
    faqH: "Questions",
    faq: [
      ["What is the difference between the three pujas?", "Samanya puja (₹2,100) is a 45-minute puja and havan. Vishesh puja (₹5,100) is a 1-hour puja for a special wish, performed with 21 kinds of herbs. Maha Vishesh puja (₹11,000) is a 2-hour puja with full vidhi-vidhan and 36 kinds of herbs, for the removal of all obstacles."],
      ["How much is the temple receipt?", "Samanya puja: ₹350 (included in the ₹2,100). Vishesh puja: ₹500. Maha Vishesh puja: ₹700."],
      ["How do I book an anushthan?", "Call Pandit ji on +91 91790 74823. You will get full details about the anushthan on the call."],
      ["Can I book without coming to Nalkheda?", "Yes. The sankalp is taken in your name. Choose “Online – live video” or “recorded video” when booking."],
      ["Why is Baglamukhi havan performed?", "Devotees believe Maa Baglamukhi havan helps overcome enemies (shatru badha), court cases, debts and other obstacles. The right puja depends on your need: ask Pandit ji on a call."],
      ["Where is Maa Baglamukhi Mandir, Nalkheda?", "In Nalkheda town, Dist. Agar Malwa, Madhya Pradesh, on the bank of the Lakhundar river. Use the “Directions” button above for Google Maps."],
      ["How is payment done?", "Pandit ji shares payment details on WhatsApp or by phone after confirming your booking."],
    ],
    notice: "Bookings are taken only on +91 91790 74823 (call / WhatsApp). This is the personal booking site of Pt. Rishabh Sharma, not the temple trust’s website.",
    fName: "Your name",
    fNameP: "Name for sankalp",
    fDate: "Preferred date",
    fMode: "How will you join?",
    modes: ["Visit the temple", "Online – live video", "Online – recorded video"],
    fNote: "Note (optional)",
    fNoteP: "Gotra, family names, your manokamna",
    send: "Continue on WhatsApp",
    waHello: "Jai Maa Baglamukhi 🙏 I would like to know about havan bookings at Nalkheda.",
    msg: { book: "I would like to book", name: "Name", date: "Preferred date", flexible: "flexible", mode: "Mode", note: "Note" },
  },
  hi: {
    tag: "माँ बगलामुखी मंदिर · नलखेड़ा",
    wa: "व्हाट्सएप",
    call: "कॉल",
    heroH: "माँ बगलामुखी हवन, नलखेड़ा",
    heroP: "माँ बगलामुखी मंदिर, नलखेड़ा (जिला आगर मालवा, म.प्र.) में पं. ऋषभ शर्मा द्वारा पूर्ण विधि-विधान से हवन। बुकिंग के लिए सीधे कॉल या व्हाट्सएप करें।",
    explore: "हवन के प्रकार देखें",
    callNow: "पंडित जी को कॉल करें",
    hint: "कमल को घुमाएँ · जगाने के लिए टैप करें",
    pujaH: "हवन के प्रकार",
    pujaSub: "माँ बगलामुखी हवन तीन प्रकार से होता है। कार्ड स्वाइप करें, बुक करने के लिए सामने के कार्ड पर टैप करें।",
    bookThis: "यह सेवा बुक करें",
    book: "बुक करें",
    tapBook: "बुक करने के लिए टैप करें  ›",
    onCall: "जानकारी कॉल पर",
    dakshina: "दक्षिणा",
    receipt: "रसीद",
    panditH: "आपके पुरोहित",
    panditSub: "तिथि, मुहूर्त और संकल्प के लिए सीधे पंडित जी से बात करें।",
    panditRole: "पुरोहित, माँ बगलामुखी मंदिर",
    directions: "रास्ता देखें",
    howH: "कैसे होता है",
    howSub: "सरल, पारदर्शी, व्यक्तिगत।",
    s1h: "पूजा चुनें और संदेश भेजें",
    s1p: "कोई पूजा चुनें और अपना विवरण व्हाट्सएप पर भेजें, या कॉल करें।",
    s2h: "संकल्प व समय",
    s2p: "पंडित जी तिथि, मुहूर्त और आपके नाम का संकल्प तय करते हैं।",
    s3h: "पूजा संपन्न होती है",
    s3p: "नलखेड़ा मंदिर में पूर्ण विधि से पूजा व हवन किया जाता है।",
    s4h: "दर्शन व प्रसाद",
    s4p: "स्वयं उपस्थित हों या लाइव / रिकॉर्डेड वीडियो पाएँ।",
    galH: "गैलरी",
    galSub: "नलखेड़ा के फोटो व वीडियो",
    aboutH: "माँ बगलामुखी मंदिर, नलखेड़ा",
    aboutP: [
      "नलखेड़ा (जिला आगर मालवा, मध्य प्रदेश) में लखुंदर नदी के तट पर स्थित माँ बगलामुखी मंदिर देश के प्रमुख बगलामुखी सिद्ध पीठों में गिना जाता है। यहाँ माँ के त्रिमुखी स्वरूप की पूजा होती है। मान्यता है कि यह मंदिर महाभारत काल का है और भगवान श्रीकृष्ण के कहने पर पांडवों ने यहाँ माँ की आराधना की थी।",
      "माँ बगलामुखी, जिन्हें पीताम्बरा भी कहा जाता है, दस महाविद्याओं में आठवीं महाविद्या हैं। श्रद्धालु यहाँ बगलामुखी हवन, पूजा, जाप और अनुष्ठान करवाते हैं। मान्यता है कि इससे शत्रु बाधा, कोर्ट-कचहरी और हर प्रकार की बाधाओं से मुक्ति मिलती है।",
      "पं. ऋषभ शर्मा नलखेड़ा में सामान्य, विशेष व महाविशेष हवन तथा बगलामुखी अनुष्ठान पूर्ण विधि-विधान से करवाते हैं, आप स्वयं आकर या ऑनलाइन, आपके नाम के संकल्प के साथ।",
    ],
    malaH: "डिजिटल माला",
    malaSub: "जाप गिनने के लिए टैप करें।",
    rounds: "पूर्ण मालाएँ:",
    per: "हर माला में 108",
    faqH: "प्रश्न",
    faq: [
      ["तीनों पूजा में क्या अंतर है?", "सामान्य पूजा (₹2,100) 45 मिनट की पूजा व हवन है। विशेष पूजा (₹5,100) 1 घंटे की होती है, जो विशेष मनोकामना के लिए 21 प्रकार की जड़ी-बूटियों के द्वारा की जाती है। महाविशेष पूजा (₹11,000) सर्वबाधा निवारण के लिए 36 प्रकार की जड़ी-बूटियों के द्वारा विधि-विधान के साथ 2 घंटे की पूजा है।"],
      ["रसीद कितनी लगती है?", "सामान्य पूजा: ₹350 (₹2,100 में शामिल)। विशेष पूजा: ₹500। महाविशेष पूजा: ₹700।"],
      ["अनुष्ठान कैसे बुक करें?", "पंडित जी को +91 91790 74823 पर कॉल करें। कॉल द्वारा आपको अनुष्ठान की पूरी जानकारी प्राप्त होगी।"],
      ["क्या नलखेड़ा आए बिना बुकिंग हो सकती है?", "हाँ। संकल्प आपके नाम से लिया जाता है। बुकिंग में “ऑनलाइन – लाइव वीडियो” या “रिकॉर्डेड वीडियो” चुनें।"],
      ["बगलामुखी हवन क्यों किया जाता है?", "मान्यता है कि माँ बगलामुखी हवन से शत्रु बाधा, कोर्ट-कचहरी, कर्ज़ और अन्य बाधाओं से मुक्ति मिलती है। आपकी आवश्यकता के अनुसार कौन-सी पूजा उचित है, यह पंडित जी से कॉल पर पूछें।"],
      ["माँ बगलामुखी मंदिर नलखेड़ा कहाँ है?", "नलखेड़ा नगर, जिला आगर मालवा, मध्य प्रदेश में, लखुंदर नदी के तट पर। गूगल मैप के लिए ऊपर “रास्ता देखें” बटन दबाएँ।"],
      ["भुगतान कैसे होता है?", "बुकिंग की पुष्टि के बाद पंडित जी व्हाट्सएप या फ़ोन पर भुगतान विवरण देते हैं।"],
    ],
    notice: "बुकिंग केवल +91 91790 74823 (कॉल / व्हाट्सएप) पर ली जाती है। यह पं. ऋषभ शर्मा की व्यक्तिगत बुकिंग वेबसाइट है, मंदिर ट्रस्ट की वेबसाइट नहीं।",
    fName: "आपका नाम",
    fNameP: "संकल्प के लिए नाम",
    fDate: "पसंदीदा तिथि",
    fMode: "आप कैसे जुड़ेंगे?",
    modes: ["मंदिर आकर", "ऑनलाइन – लाइव वीडियो", "ऑनलाइन – रिकॉर्डेड वीडियो"],
    fNote: "टिप्पणी (वैकल्पिक)",
    fNoteP: "गोत्र, परिवारजनों के नाम, आपकी मनोकामना",
    send: "व्हाट्सएप पर जारी रखें",
    waHello: "जय माँ बगलामुखी 🙏 मुझे नलखेड़ा में हवन बुकिंग की जानकारी चाहिए।",
    msg: { book: "मुझे यह सेवा बुक करनी है", name: "नाम", date: "पसंदीदा तिथि", flexible: "कोई भी", mode: "माध्यम", note: "टिप्पणी" },
  },
} as const;

export const rupees = (n: number) => "₹" + n.toLocaleString("en-IN");
export const waLink = (text: string) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
export const withBase = (src: string) => (src.startsWith("/") ? (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + src : src);
