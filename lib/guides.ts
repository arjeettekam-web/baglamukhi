/* ================= Guide pages (search landing pages): edit here ================= */
// Facts that sources disagree on are worded as tradition ("it is believed") or left out.

export type Section = { h: string; p?: string[]; list?: string[]; mantra?: string };
export type GuideText = {
  title: string;
  description: string;
  h1: string;
  intro: string;
  link: string; // link text used on other pages
  sections: Section[];
  faq: [string, string][];
};
export type Guide = { slug: string; image: number /* index in GALLERY */; hi: GuideText; en: GuideText };

export const GUIDES: Guide[] = [
  {
    slug: "maa-baglamukhi",
    image: 0,
    hi: {
      title: "माँ बगलामुखी कौन हैं? मंत्र, कथा, स्वरूप व पूजा विधि | Baglamukhi",
      description: "माँ बगलामुखी (पीताम्बरा) दस महाविद्याओं में आठवीं हैं। जानें बगलामुखी नाम का अर्थ, स्वरूप, उत्पत्ति कथा, मूल मंत्र, जयंती, पीले रंग का महत्व और हवन क्यों किया जाता है।",
      h1: "माँ बगलामुखी: स्वरूप, कथा, मंत्र और पूजा",
      intro: "माँ बगलामुखी दस महाविद्याओं में आठवीं महाविद्या हैं। पीले रंग से उनके विशेष संबंध के कारण उन्हें पीताम्बरा देवी भी कहा जाता है। उन्हें स्तम्भन शक्ति की देवी माना जाता है, यानी वह शक्ति जो शत्रु की वाणी, बुद्धि और गति को रोक देती है।",
      link: "माँ बगलामुखी कौन हैं: कथा, मंत्र व पूजा",
      sections: [
        { h: "बगलामुखी नाम का अर्थ", p: [
          "नाम का एक प्रचलित अर्थ “बगुले जैसे मुख वाली” है। दूसरा मत इसे संस्कृत के “वल्गा” (लगाम) शब्द से जोड़ता है, अर्थात वह देवी जो नियंत्रण करती हैं।",
          "अंग्रेज़ी में यह नाम Baglamukhi, Bagalamukhi और Bagla Mukhi, तीनों तरह से लिखा जाता है।",
        ] },
        { h: "माँ का स्वरूप", p: [
          "प्रचलित ध्यान में माँ स्वर्ण जैसी कांति वाली हैं, पीले वस्त्र धारण करती हैं और स्वर्ण सिंहासन पर विराजमान हैं। दाहिने हाथ में गदा है और बाएँ हाथ से वे असुर की जिह्वा खींच रही हैं। यह असत्य और अन्यायपूर्ण वाणी को रोकने का प्रतीक है।",
          "नलखेड़ा में माँ के त्रिमुखी स्वरूप के दर्शन होते हैं।",
        ] },
        { h: "उत्पत्ति की कथा", p: [
          "मान्यता है कि एक समय भयंकर तूफ़ान से सृष्टि संकट में पड़ गई। तब सौराष्ट्र क्षेत्र में देवी की आराधना की गई और हरिद्रा सरोवर (हल्दी के सरोवर) से माँ बगलामुखी प्रकट हुईं, जिन्होंने तूफ़ान को शांत किया। कथा के विवरण अलग-अलग ग्रंथों में भिन्न मिलते हैं।",
        ] },
        { h: "बगलामुखी मूल मंत्र", mantra: "ॐ ह्लीं बगलामुखी देव्यै ह्लीं ॐ नमः॥", p: [
          "“ह्लीं” माँ बगलामुखी का बीज मंत्र है। जाप सामान्यतः हल्दी की माला पर 108 की गिनती से किया जाता है। अनुष्ठान या विशेष साधना गुरु या योग्य पुरोहित के मार्गदर्शन में ही करें।",
        ] },
        { h: "पूजा में पीले रंग का महत्व", list: ["पीले वस्त्र और पीला आसन", "हल्दी और हल्दी की माला", "पीले फूल", "पीले फल या पीली मिठाई का भोग"] },
        { h: "बगलामुखी जयंती और शुभ दिन", p: [
          "बगलामुखी जयंती वैशाख शुक्ल अष्टमी को मनाई जाती है, जो प्रायः अप्रैल–मई में आती है। नवरात्रि के साथ मंगलवार और शुक्रवार भी माँ की पूजा के लिए शुभ माने जाते हैं।",
        ] },
        { h: "बगलामुखी हवन क्यों किया जाता है", p: [
          "श्रद्धालु शत्रु बाधा, कोर्ट-कचहरी के मामलों, और जीवन की रुकावटों से रक्षा की प्रार्थना के लिए हवन करवाते हैं। यह आस्था का विषय है। कानूनी या स्वास्थ्य संबंधी मामलों में वकील या डॉक्टर की सलाह भी अवश्य लें।",
        ] },
      ],
      faq: [
        ["माँ बगलामुखी कौन-सी महाविद्या हैं?", "माँ बगलामुखी दस महाविद्याओं में आठवीं महाविद्या मानी जाती हैं।"],
        ["क्या बगलामुखी और पीताम्बरा एक ही देवी हैं?", "हाँ। पीले रंग से संबंध के कारण माँ बगलामुखी को पीताम्बरा देवी भी कहा जाता है।"],
        ["माँ बगलामुखी के प्रमुख मंदिर कहाँ हैं?", "नलखेड़ा (आगर मालवा, मध्य प्रदेश), पीताम्बरा पीठ दतिया (मध्य प्रदेश) और बनखंडी (कांगड़ा, हिमाचल प्रदेश) प्रमुख माने जाते हैं।"],
      ],
    },
    en: {
      title: "Baglamukhi: Meaning, Mantra, Story & Puja of Maa Baglamukhi",
      description: "Who is Maa Baglamukhi? The eighth Mahavidya, also called Pitambara. Learn the meaning of her name, her form, origin story, mool mantra, Jayanti, and why Baglamukhi havan is performed.",
      h1: "Maa Baglamukhi: Meaning, Story, Mantra and Puja",
      intro: "Maa Baglamukhi (also spelled Bagalamukhi) is the eighth of the ten Mahavidyas. She is also called Pitambara Devi because of her deep association with the colour yellow. She is revered as the goddess of stambhan, the power that stills an enemy’s speech, intellect and movement.",
      link: "Who is Maa Baglamukhi: story, mantra & puja",
      sections: [
        { h: "What does the name Baglamukhi mean?", p: [
          "A common reading is “she who has the face of a crane”. Another view links the name to the Sanskrit word valga, meaning bridle: the goddess who restrains and controls.",
          "You will see the name written as Baglamukhi, Bagalamukhi and Bagla Mukhi. All three refer to the same goddess.",
        ] },
        { h: "Her form", p: [
          "In her best-known form Maa has a golden complexion, wears yellow and sits on a golden throne. She holds a club in her right hand, and with her left she pulls the tongue of a demon, a symbol of stopping false and unjust speech.",
          "At Nalkheda, devotees have darshan of her three-faced (trimukhi) form.",
        ] },
        { h: "The origin story", p: [
          "Tradition says a terrible storm once threatened creation. The goddess was worshipped in the Saurashtra region, and Maa Baglamukhi appeared from Haridra Sarovar, the lake of turmeric, and calmed the storm. Details of the story differ between texts.",
        ] },
        { h: "Baglamukhi mool mantra", mantra: "ॐ ह्लीं बगलामुखी देव्यै ह्लीं ॐ नमः॥", p: [
          "Om Hleem Bagalamukhi Devyai Hleem Om Namah.",
          "“Hleem” is Maa Baglamukhi’s beej mantra. Jaap is usually counted in rounds of 108 on a turmeric (haldi) mala. Take up an anushthan or any special sadhana only with the guidance of a guru or a qualified purohit.",
        ] },
        { h: "Why yellow matters in her puja", list: ["Yellow clothes and a yellow asana", "Turmeric and a turmeric mala", "Yellow flowers", "Yellow fruit or sweets as bhog"] },
        { h: "Baglamukhi Jayanti and auspicious days", p: [
          "Baglamukhi Jayanti is observed on Vaishakha Shukla Ashtami, which usually falls in April or May. Navratri, Tuesdays and Fridays are also considered auspicious for her worship.",
        ] },
        { h: "Why Baglamukhi havan is performed", p: [
          "Devotees offer the havan as a prayer for protection from enemies (shatru badha), in court cases, and from obstacles in life. This is a matter of faith. For legal or health matters, please also consult a lawyer or doctor.",
        ] },
      ],
      faq: [
        ["Which Mahavidya is Baglamukhi?", "Maa Baglamukhi is counted as the eighth of the ten Mahavidyas."],
        ["Are Baglamukhi and Pitambara the same goddess?", "Yes. Maa Baglamukhi is also called Pitambara Devi because of her association with the colour yellow."],
        ["Where are the main Baglamukhi temples?", "Nalkheda (Agar Malwa, Madhya Pradesh), Pitambara Peeth in Datia (Madhya Pradesh) and Bankhandi (Kangra, Himachal Pradesh) are among the best known."],
      ],
    },
  },
  {
    slug: "baglamukhi-mandir-nalkheda",
    image: 2,
    hi: {
      title: "बगलामुखी मंदिर नलखेड़ा: दर्शन समय, इतिहास, कैसे पहुँचें",
      description: "माँ बगलामुखी मंदिर नलखेड़ा (आगर मालवा, म.प्र.) की यात्रा गाइड: दर्शन समय, इतिहास, त्रिमुखी स्वरूप, उज्जैन से दूरी, कैसे पहुँचें और हवन बुकिंग की जानकारी।",
      h1: "माँ बगलामुखी मंदिर, नलखेड़ा: यात्रा गाइड",
      intro: "माँ बगलामुखी मंदिर मध्य प्रदेश के आगर मालवा जिले के नलखेड़ा नगर में, लखुंदर नदी के तट पर स्थित है। यह देश के प्रमुख बगलामुखी सिद्ध पीठों में गिना जाता है और यहाँ दूर-दूर से श्रद्धालु दर्शन व हवन के लिए आते हैं।",
      link: "नलखेड़ा मंदिर: दर्शन समय व कैसे पहुँचें",
      sections: [
        { h: "दर्शन का समय", p: [
          "मंदिर सामान्यतः सुबह 5 बजे से रात 9 बजे तक खुला बताया जाता है। नवरात्रि और पर्वों पर समय बदल सकता है, इसलिए निकलने से पहले फ़ोन पर पुष्टि कर लें।",
        ] },
        { h: "इतिहास और मान्यता", p: [
          "मान्यता है कि मंदिर महाभारत काल का है और भगवान श्रीकृष्ण के कहने पर युधिष्ठिर ने यहाँ माँ की आराधना की थी।",
          "गर्भगृह में मध्य में माँ बगलामुखी विराजमान हैं और उनके दोनों ओर माँ लक्ष्मी व माँ सरस्वती हैं।",
        ] },
        { h: "नलखेड़ा कैसे पहुँचें", list: [
          "उज्जैन से: आगर मालवा होते हुए लगभग 98 किमी, सड़क से करीब 2 से 2.5 घंटे।",
          "बस से: आगर मालवा या सुसनेर तक बस, वहाँ से नलखेड़ा के लिए स्थानीय वाहन।",
          "ट्रेन से: उज्जैन जंक्शन तक ट्रेन, फिर टैक्सी या बस।",
        ] },
        { h: "कब जाएँ", p: [
          "अक्टूबर से फ़रवरी का मौसम यात्रा के लिए आरामदायक रहता है। नवरात्रि और बगलामुखी जयंती पर विशेष भीड़ रहती है। मंगलवार और शुक्रवार शुभ माने जाते हैं।",
        ] },
        { h: "नलखेड़ा में हवन करवाना", p: [
          "पं. ऋषभ शर्मा यहाँ सामान्य पूजा (₹2,100, 45 मिनट), विशेष पूजा (₹5,100, 1 घंटा) और महाविशेष पूजा (₹11,000, 2 घंटे) करवाते हैं। आने से पहले कॉल या व्हाट्सएप पर तिथि और समय तय कर लें। न आ सकें तो ऑनलाइन संकल्प के साथ भी पूजा हो सकती है।",
        ] },
      ],
      faq: [
        ["उज्जैन से नलखेड़ा बगलामुखी मंदिर कितनी दूर है?", "आगर मालवा होते हुए लगभग 98 किमी। सड़क से करीब 2 से 2.5 घंटे लगते हैं।"],
        ["बगलामुखी मंदिर नलखेड़ा किस जिले में है?", "मध्य प्रदेश के आगर मालवा जिले में।"],
        ["क्या उज्जैन से एक दिन में दर्शन करके लौट सकते हैं?", "हाँ। आने-जाने में करीब 4 से 5 घंटे लगते हैं। हवन करवाना हो तो समय पहले से तय कर लें।"],
      ],
    },
    en: {
      title: "Baglamukhi Temple Nalkheda: Timings, History & How to Reach",
      description: "Visitor guide to Maa Baglamukhi Mandir, Nalkheda (Agar Malwa, Madhya Pradesh): darshan timings, history, distance from Ujjain, how to reach, best time to visit and havan booking.",
      h1: "Maa Baglamukhi Temple, Nalkheda: Visitor Guide",
      intro: "Maa Baglamukhi Mandir stands on the bank of the Lakhundar river in Nalkheda, a town in the Agar Malwa district of Madhya Pradesh. It is counted among India’s main Baglamukhi siddh peeths, and devotees travel long distances for darshan and havan.",
      link: "Nalkheda temple: timings & how to reach",
      sections: [
        { h: "Darshan timings", p: [
          "The temple is generally reported to be open from 5 am to 9 pm. Hours can change during Navratri and festivals, so please confirm by phone before you set out.",
        ] },
        { h: "History and tradition", p: [
          "By tradition the temple dates to the Mahabharata era, when Yudhishthira is believed to have worshipped Maa here on Shri Krishna’s advice.",
          "In the sanctum Maa Baglamukhi is at the centre, with Maa Lakshmi and Maa Saraswati on either side.",
        ] },
        { h: "How to reach Nalkheda", list: [
          "From Ujjain: about 98 km via Agar Malwa, roughly 2 to 2.5 hours by road.",
          "By bus: take a bus to Agar Malwa or Susner, then local transport to Nalkheda.",
          "By train: travel to Ujjain Junction, then continue by taxi or bus.",
        ] },
        { h: "Best time to visit", p: [
          "October to February is the most comfortable season. Expect crowds during Navratri and Baglamukhi Jayanti. Tuesdays and Fridays are considered auspicious.",
        ] },
        { h: "Having a havan performed at Nalkheda", p: [
          "Pt. Rishabh Sharma performs Samanya Puja (₹2,100, 45 minutes), Vishesh Puja (₹5,100, 1 hour) and Maha Vishesh Puja (₹11,000, 2 hours) here. Fix the date and time by call or WhatsApp before you travel. If you cannot come, the puja can be done online with a sankalp in your name.",
        ] },
      ],
      faq: [
        ["How far is Baglamukhi Temple Nalkheda from Ujjain?", "About 98 km via Agar Malwa, which takes roughly 2 to 2.5 hours by road."],
        ["Which district is Nalkheda in?", "Nalkheda is in the Agar Malwa district of Madhya Pradesh."],
        ["Can I visit Nalkheda from Ujjain in one day?", "Yes. The round trip takes about 4 to 5 hours of driving. If you want a havan, fix the time in advance."],
      ],
    },
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug)!;
