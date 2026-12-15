/* ================= Site content: edit here ================= */

export type Lang = "hi" | "en";

export const CONFIG = {
  pandit: { en: "Pt. Rishabh Sharma", hi: "पं. ऋषभ शर्मा" },
  temple: { en: "Maa Baglamukhi Mandir", hi: "माँ बगलामुखी मंदिर" },
  place: { en: "Nalkheda, Madhya Pradesh", hi: "नलखेड़ा, मध्य प्रदेश" },
  phoneDisplay: "+91 91790 74823",
  phoneTel: "+919179074823",
  whatsapp: "919179074823", // country code + number, no "+"
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Maa+Baglamukhi+Mandir+Nalkheda",
};

export type Puja = {
  id: string;
  icon: string;
  featured?: boolean;
  price: number;
  en: string;
  hi: string;
  time: Record<Lang, string>;
  tag: Record<Lang, string>;
  desc: Record<Lang, string>;
  points: Record<Lang, string[]>;
};

export const PUJAS: Puja[] = [
  {
    id: "samanya",
    icon: "🪔",
    price: 2100,
    en: "Samanya Puja",
    hi: "सामान्य पूजा",
    time: { en: "45 min", hi: "45 मिनट" },
    tag: { en: "Standard havan", hi: "सामान्य हवन" },
    desc: {
      en: "Maa Baglamukhi puja and havan, performed by Pandit ji at the Nalkheda temple.",
      hi: "नलखेड़ा मंदिर में पंडित जी द्वारा माँ बगलामुखी की पूजा व हवन।",
    },
    points: {
      en: ["45-minute puja & havan", "Dakshina ₹2,100", "₹350 of this goes to the temple receipt"],
      hi: ["45 मिनट की पूजा व हवन", "दक्षिणा ₹2,100", "इसमें ₹350 मंदिर रसीद के लगते हैं"],
    },
  },
  {
    id: "vishesh",
    icon: "🌶️",
    featured: true,
    price: 5100,
    en: "Vishesh Puja",
    hi: "विशेष पूजा",
    time: { en: "1 hour", hi: "1 घंटा" },
    tag: { en: "For a special wish", hi: "विशेष मनोकामना हेतु" },
    desc: {
      en: "Performed for a special wish (manokamna): a red-chilli havan with 21 kinds of herbs.",
      hi: "विशेष मनोकामना के लिए की जाने वाली पूजा: 21 प्रकार की जड़ी-बूटी के साथ लाल मिर्च का हवन।",
    },
    points: {
      en: ["1-hour puja for a special manokamna", "Red-chilli havan with 21 kinds of herbs", "Dakshina ₹5,100"],
      hi: ["विशेष मनोकामना के लिए 1 घंटे की पूजा", "21 प्रकार की जड़ी-बूटी के साथ लाल मिर्च का हवन", "दक्षिणा ₹5,100"],
    },
  },
];

/* Add real photos: put files in /public/gallery and set src to "/gallery/name.jpg". Empty src shows a placeholder tile. */
export const GALLERY = [
  { src: "", e: "🛕", en: "Temple darshan", hi: "मंदिर दर्शन" },
  { src: "", e: "🔥", en: "Havan in progress", hi: "हवन संपन्न होते हुए" },
  { src: "", e: "🌶️", en: "Red-chilli havan", hi: "लाल मिर्च हवन" },
  { src: "", e: "🌼", en: "Maa’s shringar", hi: "माँ का श्रृंगार" },
  { src: "", e: "📿", en: "Mantra jaap", hi: "मंत्र जाप" },
];

export const T = {
  en: {
    tag: "Maa Baglamukhi Mandir · Nalkheda",
    wa: "WhatsApp",
    call: "Call",
    heroH: "Maa Baglamukhi Havan, Nalkheda",
    heroP: "Havan performed with full vidhi by Pt. Rishabh Sharma at Maa Baglamukhi Mandir, Nalkheda (Madhya Pradesh). Call or WhatsApp directly to book.",
    explore: "See havan options",
    callNow: "Call Pandit ji",
    hint: "Drag the lotus · tap to awaken it",
    pujaH: "Havan Options",
    pujaSub: "Choose the puja that suits your need.",
    book: "Book this puja",
    popular: "Special wish",
    dakshina: "Dakshina",
    panditH: "Your Purohit",
    panditSub: "Talk to Pandit ji directly about date, muhurat and sankalp.",
    panditRole: "Purohit, Maa Baglamukhi Mandir",
    directions: "Directions",
    howH: "How it works",
    howSub: "Simple, transparent, personal.",
    s1h: "Choose & message",
    s1p: "Pick Samanya or Vishesh puja and send your details on WhatsApp, or call.",
    s2h: "Sankalp & schedule",
    s2p: "Pandit ji confirms the date, muhurat and the sankalp in your name.",
    s3h: "Havan is performed",
    s3p: "The havan is performed with full vidhi at the Nalkheda temple.",
    s4h: "Darshan & prasad",
    s4p: "Join in person or receive a live / recorded video.",
    galH: "Gallery",
    galSub: "Moments from Nalkheda",
    malaH: "Digital Mala",
    malaSub: "Tap to count your jaap.",
    rounds: "Rounds completed:",
    per: "108 per round",
    faqH: "Questions",
    faq: [
      ["What is the difference between Samanya and Vishesh puja?", "Samanya puja (₹2,100) is a 45-minute puja and havan. Vishesh puja (₹5,100) is a 1-hour puja done for a special wish, with a red-chilli havan using 21 kinds of herbs."],
      ["Is the temple receipt included?", "For Samanya puja, ₹350 of the ₹2,100 goes to the temple receipt. Ask Pandit ji on WhatsApp for any other details."],
      ["Can I book without coming to Nalkheda?", "Yes. The sankalp is taken in your name. Choose “Online – live video” or “recorded video” when booking."],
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
    heroP: "माँ बगलामुखी मंदिर, नलखेड़ा (मध्य प्रदेश) में पं. ऋषभ शर्मा द्वारा पूर्ण विधि-विधान से हवन। बुकिंग के लिए सीधे कॉल या व्हाट्सएप करें।",
    explore: "हवन के प्रकार देखें",
    callNow: "पंडित जी को कॉल करें",
    hint: "कमल को घुमाएँ · जगाने के लिए टैप करें",
    pujaH: "हवन के प्रकार",
    pujaSub: "अपनी आवश्यकता के अनुसार पूजा चुनें।",
    book: "यह पूजा बुक करें",
    popular: "विशेष मनोकामना",
    dakshina: "दक्षिणा",
    panditH: "आपके पुरोहित",
    panditSub: "तिथि, मुहूर्त और संकल्प के लिए सीधे पंडित जी से बात करें।",
    panditRole: "पुरोहित, माँ बगलामुखी मंदिर",
    directions: "रास्ता देखें",
    howH: "कैसे होता है",
    howSub: "सरल, पारदर्शी, व्यक्तिगत।",
    s1h: "पूजा चुनें और संदेश भेजें",
    s1p: "सामान्य या विशेष पूजा चुनें और अपना विवरण व्हाट्सएप पर भेजें, या कॉल करें।",
    s2h: "संकल्प व समय",
    s2p: "पंडित जी तिथि, मुहूर्त और आपके नाम का संकल्प तय करते हैं।",
    s3h: "हवन संपन्न होता है",
    s3p: "नलखेड़ा मंदिर में पूर्ण विधि से हवन किया जाता है।",
    s4h: "दर्शन व प्रसाद",
    s4p: "स्वयं उपस्थित हों या लाइव / रिकॉर्डेड वीडियो पाएँ।",
    galH: "गैलरी",
    galSub: "नलखेड़ा के पावन क्षण",
    malaH: "डिजिटल माला",
    malaSub: "जाप गिनने के लिए टैप करें।",
    rounds: "पूर्ण मालाएँ:",
    per: "हर माला में 108",
    faqH: "प्रश्न",
    faq: [
      ["सामान्य और विशेष पूजा में क्या अंतर है?", "सामान्य पूजा (₹2,100) 45 मिनट की पूजा व हवन है। विशेष पूजा (₹5,100) 1 घंटे की होती है, जो विशेष मनोकामना के लिए की जाती है, इसमें 21 प्रकार की जड़ी-बूटी के साथ लाल मिर्च का हवन होता है।"],
      ["क्या मंदिर की रसीद शामिल है?", "सामान्य पूजा के ₹2,100 में ₹350 मंदिर रसीद के लगते हैं। अन्य जानकारी के लिए पंडित जी से व्हाट्सएप पर पूछें।"],
      ["क्या नलखेड़ा आए बिना बुकिंग हो सकती है?", "हाँ। संकल्प आपके नाम से लिया जाता है। बुकिंग में “ऑनलाइन – लाइव वीडियो” या “रिकॉर्डेड वीडियो” चुनें।"],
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
    msg: { book: "मुझे यह पूजा बुक करनी है", name: "नाम", date: "पसंदीदा तिथि", flexible: "कोई भी", mode: "माध्यम", note: "टिप्पणी" },
  },
} as const;

export const rupees = (n: number) => "₹" + n.toLocaleString("en-IN");
export const waLink = (text: string) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
export const withBase = (src: string) => (src.startsWith("/") ? (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + src : src);
