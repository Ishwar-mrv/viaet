"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Languages,
  Calculator,
  FlaskConical,
  Cpu,
  Sprout,
  TrendingUp,
  Landmark,
  Layers,
  Sparkles,
  ChevronDown,
  BookOpen,
  Printer,
  ExternalLink,
  School,
  UserCheck,
} from "lucide-react";

type WingKey = "class5" | "class6" | "junior" | "secondary" | "senior";

interface TreeBranch {
  title: string;
  subtopics: string;
}

interface SubjectTreeCard {
  subject: string;
  subject_hi: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  bgLight: string;
  badge?: string;
  note?: string;
  chapters?: string[];
  branches?: TreeBranch[];
}

export default function SyllabusSection({ standalone = false }: { standalone?: boolean }) {
  const [activeWing, setActiveWing] = useState<WingKey>("class5");

  // Track accordion expand/collapse state for each card
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    "class5-0": true,
    "class5-1": true,
    "class6-0": true,
    "class6-1": true,
    "junior-0": true,
    "secondary-0": true,
    "senior-common-0": true,
    "senior-stream-0": true,
  });

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const wings: { key: WingKey; label: string; classes: string }[] = [
    { key: "class5", label: "Class 5th (SCERT)", classes: "कक्षा 5वीं संपूर्ण पाठ्यक्रम" },
    { key: "class6", label: "Class 6th (NEP SCERT)", classes: "कक्षा 6वीं नया पाठ्यक्रम (2026-27)" },
    { key: "junior", label: "Class 7th – 8th", classes: "Junior Middle Wing" },
    { key: "secondary", label: "Class 9th – 10th", classes: "Secondary Board Wing" },
    { key: "senior", label: "Class 11th – 12th", classes: "Senior Secondary (5 Streams)" },
  ];

  // 0. Class 5th Official CG SCERT Syllabus (2026-27)
  const class5thTree: SubjectTreeCard[] = [
    {
      subject: "1. हिन्दी (हिन्दी, छत्तीसगढ़ी एवं संस्कृत)",
      subject_hi: "कुल 26 पाठ · SCERT छत्तीसगढ़ पाठ्यपुस्तक",
      icon: Languages,
      accentColor: "border-amber-500 bg-amber-500 text-amber-600",
      bgLight: "bg-amber-50 text-amber-700 border-amber-200",
      badge: "कुल 26 पाठ",
      note: "नोट: इस पाठ्यपुस्तक में हिंदी के साथ छत्तीसगढ़ी और संस्कृत के पाठ मिलाकर कुल 26 पाठ हैं।",
      chapters: [
        "1. मैं अमर शहीदों का चारण",
        "2. घी, गुड़ और शहद देने वाला वृक्ष",
        "3. सोन के फर",
        "4. समय का महत्व",
        "5. चित्रकार मोर",
        "6. महापुरुषों का बचपन",
        "7. क्यूँ-क्यूँ छोरी",
        "8. समय : सबसे अमूल्य धन",
        "9. वृंद के दोहे",
        "10. सुनीता की पहिया कुर्सी",
        "11. रोबोट",
        "12. गुंडाधूर",
        "13. जंगल के राम कहानी",
        "14. रेशम, चंदन और सोने की धरती - कर्नाटक",
        "15. ईदगाह",
        "16. राष्ट्र-प्रहरी",
        "17. सुनता के डोर",
        "18. गुरु और चेला",
        "19. छत्तीसगढ़ी लोकगीत एवं कहानियाँ (संकलन)",
        "20. संस्कृत पाठमाला - वंदना एवं सुभाषितानि (संकलन)",
      ],
    },
    {
      subject: "2. ENGLISH",
      subject_hi: "Total 16 Chapters · English Reader",
      icon: Languages,
      accentColor: "border-blue-500 bg-blue-500 text-blue-600",
      bgLight: "bg-blue-50 text-blue-700 border-blue-200",
      badge: "Total 16 Chapters",
      chapters: [
        "1. The Balloon Man",
        "2. Sattu Goes Shopping",
        "3. The Fish and the Duck",
        "4. Cats",
        "5. At the Platform",
        "6. Zoo Manners",
        "7. The Little Fir Tree",
        "8. I Want",
        "9. He is My Brother",
        "10. I am Lucky",
        "11. The Miser",
        "12. Nina and the Baby Sparrows",
        "13. The Talkative Barber",
        "14. Topsy-turvy Land",
        "15. Gulliver's Travels",
        "16. Around the World",
      ],
    },
    {
      subject: "3. गणित / MATHEMATICS",
      subject_hi: "कुल 23 पाठ · छत्तीसगढ़ बोर्ड गणित",
      icon: Calculator,
      accentColor: "border-emerald-500 bg-emerald-500 text-emerald-600",
      bgLight: "bg-emerald-50 text-emerald-700 border-emerald-200",
      badge: "कुल 23 पाठ",
      chapters: [
        "1. संख्याएँ (Numbers)",
        "2. संक्रियाएँ (Operations)",
        "3. लाभ और हानि (Profit and Loss)",
        "4. ऐकिक नियम (Unitary Method)",
        "5. औसत (Average)",
        "6. गुणज एवं गुणनखंड (Multiples and Factors)",
        "7. भिन्न (Fractions)",
        "8. दशमलव (Decimals)",
        "9. सममिति (Symmetry)",
        "10. कोण (Angles)",
        "11. ज्यामितीय आकृतियाँ (Geometrical Figures)",
        "12. लंबाई (Length)",
        "13. भार (Weight)",
        "14. धारिता (Capacity)",
        "15. मुद्रा (Money)",
        "16. समय (Time)",
        "17. बिल बनाना (Billing)",
        "18. परिमाप (Perimeter)",
        "19. क्षेत्रफल (Area)",
        "20. आँकड़ों का निरूपण (Data Handling)",
        "21. पैटर्न एवं पहेलियाँ (Pattern and Riddles)",
        "22. देवनागरी अंक (Devanagari Numerals)",
        "23. वैदिक गणित (Vedic Maths)",
      ],
    },
    {
      subject: "4. पर्यावरण अध्ययन / EVS",
      subject_hi: "कुल 31 पाठ · हमारा पर्यावरण एवं छत्तीसगढ़",
      icon: FlaskConical,
      accentColor: "border-purple-500 bg-purple-500 text-purple-600",
      bgLight: "bg-purple-50 text-purple-700 border-purple-200",
      badge: "कुल 31 पाठ",
      chapters: [
        "1. आओ करें सर्वे (Let's do a Survey)",
        "2. दिशा, पैमाना और नक्शा (Direction, Scale and Map)",
        "3. जड़ और पत्ती (Roots and Leaves)",
        "4. हमारे राष्ट्रीय प्रतीक (Our National Symbols)",
        "5. मच्छर और मलेरिया (Mosquitoes and Malaria)",
        "6. नक्शा बोलता है (The Map Speaks)",
        "7. साँप (Snakes)",
        "8. बैंक (Bank)",
        "9. महानदी की आत्मकथा (The Autobiography of Mahanadi)",
        "10. लोहा कैसे बनता है? (How is Iron Made?)",
        "11. छत्तीसगढ़ के जंगल (The Jungles of Chhattisgarh)",
        "12. दर्पण का जादू (Magic with Mirrors)",
        "13. हमारी त्वचा (The Skin)",
        "14. घर्षण (Friction)",
        "15. चींटियाँ (Ants)",
        "16. जंतुओं का भोजन (Food of Animals)",
        "17. हड्डियाँ (Bones)",
        "18. हाट - साप्ताहिक बाज़ार (Haat - A Weekly Market)",
        "19. दिव्यांगता अभिशाप नहीं (Divyang, Not a Curse)",
        "20. सौर ऊर्जा (Solar Energy)",
        "21. तालागाँव (Talagaon)",
        "22. यातायात के साधन (Means of Transport)",
        "23. गोवा की सैर (A Visit to Goa)",
        "24. लुई पाश्चर (Louis Pasteur)",
        "25. बीजों की यात्रा (The Journey of Seeds)",
        "26. मिट्टी और पत्थर (Mud and Stones)",
        "27. छत्तीसगढ़ के वीर सपूत (The Brave Warrior of Chhattisgarh)",
        "28. पंजाब (Punjab)",
        "29. छत्तीसगढ़ की हस्तकला (Handicrafts of Chhattisgarh)",
        "30. कंप्यूटर के चमत्कार (Wonders of Computer)",
        "31. आपदा प्रबंधन (Disaster Management)",
      ],
    },
    {
      subject: "5. अतिरिक्त विषय (Extra / Co-curricular)",
      subject_hi: "सामान्य ज्ञान, कंप्यूटर शिक्षा, कला एवं योग",
      icon: Cpu,
      accentColor: "border-indigo-500 bg-indigo-500 text-indigo-600",
      bgLight: "bg-indigo-50 text-indigo-700 border-indigo-200",
      badge: "Co-curricular",
      chapters: [
        "1. सामान्य ज्ञान (General Knowledge) — राष्ट्रीय प्रतीक, छत्तीसगढ़ व भारत दर्शन",
        "2. कंप्यूटर शिक्षा (Computer Basics) — इनपुट/आउटपुट डिवाइसेज, की-बोर्ड, माउस, पेंट",
        "3. कला एवं चित्रकला (Art & Drawing) — दृश्य कला एवं बुनियादी स्केचिंग",
        "4. शारीरिक शिक्षा एवं योग (Physical Education & Yoga) — आसन, प्राणायाम व स्वास्थ्य",
      ],
    },
  ];

  // 1. Class 6th Official CG SCERT Syllabus (2026-27 / NEP आधारित)
  const class6thTree: SubjectTreeCard[] = [
    {
      subject: "1. हिन्दी (मल्हार - छत्तीसगढ़ संस्करण)",
      subject_hi: "कुल 14 पाठ · NEP आधारित नवीन पाठ्यपुस्तक",
      icon: Languages,
      accentColor: "border-amber-500 bg-amber-500 text-amber-600",
      bgLight: "bg-amber-50 text-amber-700 border-amber-200",
      badge: "कुल 14 पाठ",
      chapters: [
        "1. मातृभूमि",
        "2. गोल",
        "3. पहली बूँद",
        "4. हार की जीत",
        "5. रहीम के दोहे",
        "6. मेरी माँ",
        "7. जलाते चलो",
        "8. सत्रिया और बिहू नृत्य",
        "9. मैया मैं नहिं माखन खायो",
        "10. परीक्षा",
        "11. चेतक की वीरता",
        "12. हिन्द महासागर में छोटा-सा हिंदुस्तान",
        "13. पेड़ की बात",
        "14. छत्तीसगढ़ की लोक-संस्कृति एवं महापुरुष (स्थानीय संकलन)",
      ],
    },
    {
      subject: "2. ENGLISH (Poorvi - Chhattisgarh Edition)",
      subject_hi: "Total 16 Chapters · English Reader",
      icon: Languages,
      accentColor: "border-blue-500 bg-blue-500 text-blue-600",
      bgLight: "bg-blue-50 text-blue-700 border-blue-200",
      badge: "16 Chapters",
      chapters: [
        "1. A Bottle of Dew",
        "2. The Raven and the Fox",
        "3. Rama to the Rescue",
        "4. The Unlikely Best Friends",
        "5. A Friend's Prayer",
        "6. The Chair",
        "7. Neem Baba",
        "8. What a Bird Thought",
        "9. Spices that Heal Us",
        "10. Change of Heart",
        "11. The Winner",
        "12. Yoga - A Way of Life",
        "13. Hamara Bharat - Incredible India!",
        "14. The Kites",
        "15. Ila Sachani: Embroidering Dreams with her Feet",
        "16. National War Memorial",
      ],
    },
    {
      subject: "3. संस्कृत / SANSKRIT (दीपकम् - Deepakam)",
      subject_hi: "कुल 15 पाठ · व्यावहारिक एवं नैतिक संस्कृत",
      icon: BookOpen,
      accentColor: "border-orange-500 bg-orange-500 text-orange-600",
      bgLight: "bg-orange-50 text-orange-700 border-orange-200",
      badge: "कुल 15 पाठ",
      chapters: [
        "1. वयं वर्णमाला पठामः",
        "2. एषः कः? एषा का? एतत् किम्?",
        "3. अहं च त्वं च",
        "4. अहं प्रातः उत्तिष्ठामि",
        "5. शूराः वयं धीराः वयम्",
        "6. सः एव महान् चित्रकारः",
        "7. अतिथिदेवो भव",
        "8. बुद्धिः सर्वार्थसाधिका",
        "9. यो जानाति सः पण्डितः",
        "10. त्वम् आपणं गच्छ",
        "11. पृथिव्यां त्रीणि रत्नानि",
        "12. आलस्यं हि मनुष्याणां शरीरस्थो महान् रिपुः",
        "13. सङ्ख्यागणना ननु सरला",
        "14. माधवस्य प्रियम् अङ्गम्",
        "15. वृक्षाः सत्पुरुषाः इव",
      ],
    },
    {
      subject: "4. गणित / MATHEMATICS (गणित प्रकाश)",
      subject_hi: "कुल 10 पाठ · Ganita Prakash (NEP आधारित)",
      icon: Calculator,
      accentColor: "border-emerald-500 bg-emerald-500 text-emerald-600",
      bgLight: "bg-emerald-50 text-emerald-700 border-emerald-200",
      badge: "कुल 10 पाठ",
      chapters: [
        "1. गणित में पैटर्न (Patterns in Mathematics)",
        "2. रेखाएँ और कोण (Lines and Angles)",
        "3. संख्याओं का खेल (Number Play)",
        "4. आँकड़ों का प्रबंधन और प्रस्तुतीकरण (Data Handling and Presentation)",
        "5. अभाज्य समय (Prime Time)",
        "6. परिमाप और क्षेत्रफल (Perimeter and Area)",
        "7. भिन्न (Fractions)",
        "8. रचनाओं के साथ खेलना (Playing with Constructions)",
        "9. सममिति (Symmetry)",
        "10. दूसरी तरफ की शून्य / पूर्णांक (The Other Side of Zero / Integers)",
      ],
    },
    {
      subject: "5. विज्ञान / SCIENCE (जिज्ञासा - Curiosity)",
      subject_hi: "कुल 12 पाठ · प्रायोगिक एवं आधुनिक विज्ञान",
      icon: FlaskConical,
      accentColor: "border-purple-500 bg-purple-500 text-purple-600",
      bgLight: "bg-purple-50 text-purple-700 border-purple-200",
      badge: "कुल 12 पाठ",
      chapters: [
        "1. विज्ञान का अनूठा संसार (The Wonderful World of Science)",
        "2. सजीव जगत में विविधता (Diversity in the Living World)",
        "3. उचित आहार - स्वस्थ शरीर का आधार (Mindful Eating: A Path to a Healthy Body)",
        "4. चुम्बकों को जानें (Exploring Magnets)",
        "5. लंबाई एवं गति का मापन (Measurement of Length and Motion)",
        "6. हमारे आस-पास की सामग्री (Materials Around Us)",
        "7. ताप एवं उसका मापन (Temperature and its Measurement)",
        "8. जल की विविध अवस्थाओं की यात्रा (A Journey through States of Water)",
        "9. दैनिक जीवन में पृथक्करण विधियाँ (Methods of Separation in Everyday Life)",
        "10. सजीव - विशेषताओं का अन्वेषण (Living Creatures: Exploring their Characteristics)",
        "11. प्रकृति की अमूल्य संपदा (Nature's Treasures)",
        "12. पृथ्वी से परे (Beyond Earth)",
      ],
    },
    {
      subject: "6. सामाजिक विज्ञान / SOCIAL SCIENCE",
      subject_hi: "कुल 14 पाठ · समाज का अध्ययन: भारत और उसके आगे",
      icon: Landmark,
      accentColor: "border-teal-500 bg-teal-500 text-teal-600",
      bgLight: "bg-teal-50 text-teal-700 border-teal-200",
      badge: "कुल 14 पाठ",
      chapters: [
        "1. पृथ्वी पर स्थानों की स्थिति (Locating Places on the Earth)",
        "2. महासागर एवं महाद्वीप (Oceans and Continents)",
        "3. स्थलरूप एवं जीवन (Landforms and Life)",
        "4. इतिहास की समय-रेखा एवं उसके स्रोत (Timeline and Sources of History)",
        "5. इंडिया, अर्थात भारत (India, That Is Bharat)",
        "6. भारतीय सभ्यता का प्रारंभ (The Beginnings of Indian Civilisation)",
        "7. भारत की सांस्कृतिक जड़ें (India's Cultural Roots)",
        "8. विविधता में एकता (Unity in Diversity)",
        "9. परिवार और समुदाय (Family and Community)",
        "10. आधारभूत लोकतंत्र - भाग 1: शासन (Grassroots Democracy — Part 1: Governance)",
        "11. आधारभूत लोकतंत्र - भाग 2: ग्रामीण क्षेत्रों में स्थानीय सरकार (Local Government in Rural Areas)",
        "12. आधारभूत लोकतंत्र - भाग 3: नगरीय क्षेत्रों में स्थानीय सरकार (Local Government in Urban Areas)",
        "13. कार्य का महत्व (The Value of Work)",
        "14. हमारे आस-पास की आर्थिक गतिविधियाँ (Economic Activities Around Us)",
      ],
    },
    {
      subject: "7. कौशल एवं अतिरिक्त विषय (NEP 2020)",
      subject_hi: "व्यावसायिक शिक्षा, शारीरिक स्वास्थ्य एवं कला",
      icon: Cpu,
      accentColor: "border-indigo-500 bg-indigo-500 text-indigo-600",
      bgLight: "bg-indigo-50 text-indigo-700 border-indigo-200",
      badge: "NEP 2020",
      chapters: [
        "1. कौशल बोध (Kaushal Bodh - Vocational Education) — व्यावसायिक कौशल परिचय एवं आत्मनिर्भरता",
        "2. खेल यात्रा (Khel Yatra - Physical Education & Well-being) — योग, शारीरिक तंदुरुस्ती व खेल",
        "3. कृति (Kriti - Art Education) — दृश्य कला, चित्रकला एवं हस्तशिल्प सृजन",
      ],
    },
  ];

  // 2. Junior Wing Tree Data (Class 7th – 8th)
  const juniorTree: SubjectTreeCard[] = [
    {
      subject: "General Hindi & Vyakaran",
      subject_hi: "सामान्य हिन्दी एवं व्याकरण",
      icon: Languages,
      accentColor: "border-amber-500 bg-amber-500 text-amber-600",
      bgLight: "bg-amber-50 text-amber-700 border-amber-200",
      badge: "Language Core",
      branches: [
        {
          title: "व्याकरण भेद एवं पद संरचना (Grammar)",
          subtopics: "संज्ञा, सर्वनाम, क्रिया, विशेषण, काल, लिंग एवं वचन की पहचान।",
        },
        {
          title: "शब्द रचना एवं भाषा शुद्धि (Vocabulary)",
          subtopics: "विलोम शब्द, पर्यायवाची, मुहावरे, लोकोक्तियाँ एवं शुद्ध-अशुद्ध वर्तनी।",
        },
      ],
    },
    {
      subject: "General English & Grammar",
      subject_hi: "अंग्रेजी भाषा एवं व्याकरण",
      icon: Languages,
      accentColor: "border-blue-500 bg-blue-500 text-blue-600",
      bgLight: "bg-blue-50 text-blue-700 border-blue-200",
      badge: "Language Core",
      branches: [
        {
          title: "Parts of Speech & Syntax",
          subtopics: "Nouns, Pronouns, Verbs, Adjectives, Prepositions, Conjunctions & Articles.",
        },
        {
          title: "Tenses & Vocabulary Usage",
          subtopics: "Present/Past/Future Tenses, Singular/Plural, Synonyms, Antonyms & Spelling check.",
        },
      ],
    },
    {
      subject: "Mathematics",
      subject_hi: "गणित (अंकगणित एवं ज्यामिति)",
      icon: Calculator,
      accentColor: "border-emerald-500 bg-emerald-500 text-emerald-600",
      bgLight: "bg-emerald-50 text-emerald-700 border-emerald-200",
      badge: "Quantitative",
      branches: [
        {
          title: "Number Systems & Fundamentals",
          subtopics: "Number System, Fractions, Decimals, Integers, Simplification, LCM & HCF.",
        },
        {
          title: "Commercial Math & Geometry",
          subtopics: "Unitary Method, Ratio, Percentage, Basic Angles, Shapes, Area & Perimeter.",
        },
      ],
    },
    {
      subject: "General Science",
      subject_hi: "सामान्य विज्ञान (दैनिक विज्ञान)",
      icon: FlaskConical,
      accentColor: "border-purple-500 bg-purple-500 text-purple-600",
      bgLight: "bg-purple-50 text-purple-700 border-purple-200",
      badge: "Scientific Inquiry",
      branches: [
        {
          title: "Living World (सजीव जगत)",
          subtopics: "Living Organisms, Plant & Animal Kingdoms, Human Body Organs & Nutrition.",
        },
        {
          title: "Physical Environment & Daily Science",
          subtopics: "States of Matter, Light & Shadows, Magnets, Air & Water, Everyday Science.",
        },
      ],
    },
    {
      subject: "Logical Reasoning & IT Foundation",
      subject_hi: "तर्कशक्ति एवं कंप्यूटर आधार",
      icon: Cpu,
      accentColor: "border-indigo-500 bg-indigo-500 text-indigo-600",
      bgLight: "bg-indigo-50 text-indigo-700 border-indigo-200",
      badge: "Aptitude & Tech",
      branches: [
        {
          title: "Mental Ability & Logical Reasoning",
          subtopics: "Pattern Recognition, Number & Alphabet Series, Coding-Decoding, Odd One Out.",
        },
        {
          title: "Information Technology (IT) Basics",
          subtopics: "Computer System, Hardware vs Software, Input/Output Devices, Windows & Office basics.",
        },
      ],
    },
  ];

  // 3. Secondary Wing Tree Data (Class 9th – 10th)
  const secondaryTree: SubjectTreeCard[] = [
    {
      subject: "Hindi & Vyakaran",
      subject_hi: "हिन्दी एवं व्यावहारिक व्याकरण",
      icon: Languages,
      accentColor: "border-amber-500 bg-amber-500 text-amber-600",
      bgLight: "bg-amber-50 text-amber-700 border-amber-200",
      badge: "Board Core",
      branches: [
        {
          title: "व्याकरण एवं शब्द रचना",
          subtopics: "संधि, समास, वाक्य रूपांतरण (सरल/संयुक्त/मिश्र), पद-परिचय, उपसर्ग व प्रत्यय।",
        },
        {
          title: "व्यावहारिक भाषा ज्ञान",
          subtopics: "मुहावरे एवं लोकोक्तियाँ, अशुद्धि शोधन, अपठित गद्यांश आधारित प्रश्न।",
        },
      ],
    },
    {
      subject: "English & Applied Grammar",
      subject_hi: "अंग्रेजी भाषा एवं व्याकरण",
      icon: Languages,
      accentColor: "border-blue-500 bg-blue-500 text-blue-600",
      bgLight: "bg-blue-50 text-blue-700 border-blue-200",
      badge: "Board Core",
      branches: [
        {
          title: "Advanced Syntax & Grammar",
          subtopics: "Subject-Verb Concord, Tenses, Modals, Active & Passive Voice, Reported Speech.",
        },
        {
          title: "Comprehension & Vocabulary",
          subtopics: "Error Identification, Editing, Idiomatic Expressions & Reading Comprehension.",
        },
      ],
    },
    {
      subject: "Mathematics",
      subject_hi: "गणित (Algebra & Geometry)",
      icon: Calculator,
      accentColor: "border-emerald-500 bg-emerald-500 text-emerald-600",
      bgLight: "bg-emerald-50 text-emerald-700 border-emerald-200",
      badge: "Board Core",
      branches: [
        {
          title: "Number Systems & Algebra",
          subtopics: "Real Numbers, Polynomials, Linear Equations in Two Variables, Quadratic Equations.",
        },
        {
          title: "Geometry & Trigonometry",
          subtopics: "Triangles (Similarity), Circles, Trigonometric Ratios, Heights & Distances.",
        },
        {
          title: "Mensuration & Data Handling",
          subtopics: "Surface Areas & Volumes, Mean, Median, Mode & Basic Probability.",
        },
      ],
    },
    {
      subject: "Science (PCB Integrated)",
      subject_hi: "विज्ञान (भौतिकी, रसायन, जीव विज्ञान)",
      icon: FlaskConical,
      accentColor: "border-purple-500 bg-purple-500 text-purple-600",
      bgLight: "bg-purple-50 text-purple-700 border-purple-200",
      badge: "Board Core",
      branches: [
        {
          title: "Physics (भौतिक विज्ञान)",
          subtopics: "Laws of Motion, Gravitation, Light (Reflection & Refraction), Electricity & Magnetism.",
        },
        {
          title: "Chemistry (रसायन विज्ञान)",
          subtopics: "Chemical Reactions, Acids, Bases & Salts, Metals & Non-Metals, Carbon Compounds.",
        },
        {
          title: "Biology (जीव विज्ञान)",
          subtopics: "Life Processes (Nutrition, Respiration, Circulation), Control & Coordination, Heredity.",
        },
      ],
    },
    {
      subject: "Mental Ability & Cyber IT",
      subject_hi: "मानसिक योग्यता एवं साइबर तकनीक",
      icon: Cpu,
      accentColor: "border-indigo-500 bg-indigo-500 text-indigo-600",
      bgLight: "bg-indigo-50 text-indigo-700 border-indigo-200",
      badge: "Analytical Aptitude",
      branches: [
        {
          title: "General Mental Ability (Aptitude)",
          subtopics: "Analogies, Direction Sense, Blood Relations, Syllogisms, Number-Letter Puzzles.",
        },
        {
          title: "Cyber Literacy & Tech Fundamentals",
          subtopics: "Internet Protocols, Cyber Safety & Ethics, Cloud Computing Basics, Operating Systems.",
        },
      ],
    },
  ];

  // 4. Senior Secondary Wing Tree Data (Class 11th – 12th)
  const seniorCommonTree: SubjectTreeCard[] = [
    {
      subject: "Hindi (व्याकरण एवं भाषा ज्ञान)",
      subject_hi: "अनिवार्य भाषा अनुभाग",
      icon: Languages,
      accentColor: "border-amber-500 bg-amber-500 text-amber-600",
      bgLight: "bg-amber-50 text-amber-700 border-amber-200",
      branches: [
        {
          title: "काव्य शास्त्र एवं पद सौंदर्य",
          subtopics: "शब्द शक्ति, रस, छंद, प्रमुख अलंकार एवं पारिभाषिक शब्दावली।",
        },
        {
          title: "भाषा शुद्धि व गद्यांश",
          subtopics: "वाक्य शुद्धि, लोकोक्तियाँ, अपठित गद्यांश आधारित अर्थग्रहण।",
        },
      ],
    },
    {
      subject: "English (Advanced Grammar)",
      subject_hi: "Compulsory Language Section",
      icon: Languages,
      accentColor: "border-blue-500 bg-blue-500 text-blue-600",
      bgLight: "bg-blue-50 text-blue-700 border-blue-200",
      branches: [
        {
          title: "Syntax & Advanced Grammar",
          subtopics: "Complex Clauses, Error Detection, Sentence Synthesis, Voice & Narration.",
        },
        {
          title: "Verbal Ability & Comprehension",
          subtopics: "Phrasal Verbs, Idioms, Contextual Vocabulary & Analytical Reading Passage.",
        },
      ],
    },
    {
      subject: "Aptitude & Computer Literacy",
      subject_hi: "तार्किक योग्यता एवं कंप्यूटर दक्षता",
      icon: Cpu,
      accentColor: "border-indigo-500 bg-indigo-500 text-indigo-600",
      bgLight: "bg-indigo-50 text-indigo-700 border-indigo-200",
      branches: [
        {
          title: "Quantitative & Analytical Aptitude",
          subtopics: "Data Interpretation, Arithmetic Reasoning, Logical Deductions & Series.",
        },
        {
          title: "Information & Digital Literacy",
          subtopics: "Computer Architecture, Operating Systems, Networking & Modern Digital Applications.",
        },
      ],
    },
  ];

  const seniorStreamsTree = [
    {
      title: "1. Science (PCM - Mathematics)",
      stream_hi: "भौतिक, रसायन एवं गणित",
      icon: Calculator,
      branches: [
        {
          title: "Physics",
          subtopics: "Kinematics, Laws of Motion, Work-Energy, Thermodynamics, Electromagnetism, Modern Physics.",
        },
        {
          title: "Chemistry",
          subtopics: "Atomic Structure, Chemical Bonding, Thermodynamics, Equilibrium, Organic Reactions.",
        },
        {
          title: "Higher Mathematics",
          subtopics: "Calculus (Derivatives & Integrals), Vectors & 3D, Matrices, Coordinate Geometry, Probability.",
        },
      ],
    },
    {
      title: "2. Science (PCB - Biology)",
      stream_hi: "भौतिक, रसायन एवं जीव विज्ञान",
      icon: FlaskConical,
      branches: [
        {
          title: "Physics",
          subtopics: "Mechanics, Properties of Bulk Matter, Thermodynamics, Optics, Dual Nature of Matter.",
        },
        {
          title: "Chemistry",
          subtopics: "States of Matter, Periodic Trends, Organic Functional Groups, Biomolecules, Solutions.",
        },
        {
          title: "Biology (Botany & Zoology)",
          subtopics: "Diversity in Living World, Cell Biology, Human & Plant Physiology, Genetics, Ecology.",
        },
      ],
    },
    {
      title: "3. Agriculture (कृषि विज्ञान)",
      stream_hi: "सस्य, मृदा एवं पशुपालन",
      icon: Sprout,
      branches: [
        {
          title: "सस्य विज्ञान (Agronomy)",
          subtopics: "छत्तीसगढ़ की प्रमुख फसलें, बीज शोधन, सिंचाई प्रणालियां, उर्वरक एवं खरपतवार नियंत्रण।",
        },
        {
          title: "मृदा विज्ञान (Soil Science)",
          subtopics: "मृदा संरचना, pH मान, पोषक तत्व प्रबंधन, जैविक खेती व फसल सुरक्षा।",
        },
        {
          title: "पशुपालन एवं डेयरी विज्ञान",
          subtopics: "उन्नत पशु नस्लें, आहार पोषण, दुग्ध उत्पादन तकनीक, पशु रोग एवं रोकथाम।",
        },
      ],
    },
    {
      title: "4. Commerce (वाणिज्य)",
      stream_hi: "लेखांकन, व्यापार एवं अर्थशास्त्र",
      icon: TrendingUp,
      branches: [
        {
          title: "Accountancy (लेखाशास्त्र)",
          subtopics: "Accounting Principles, Journal, Ledger, Trial Balance, Depreciation, Partnership Accounts.",
        },
        {
          title: "Business Studies (व्यावसायिक अध्ययन)",
          subtopics: "Principles & Functions of Management, Business Finance, Marketing & Consumer Rights.",
        },
        {
          title: "Economics (अर्थशास्त्र)",
          subtopics: "Micro & Macro Economics, National Income, Money & Banking, Demand-Supply Theories.",
        },
      ],
    },
    {
      title: "5. Arts / Humanities (कला एवं मानविकी)",
      stream_hi: "इतिहास, राजनीति एवं भूगोल",
      icon: Landmark,
      branches: [
        {
          title: "History (इतिहास)",
          subtopics: "Themes in Indian & World History, Ancient Civilizations, Freedom Struggle, Modern Era.",
        },
        {
          title: "Political Science (राजनीति विज्ञान)",
          subtopics: "Indian Constitution, Political Theory, Democratic Governance, Contemporary Global Politics.",
        },
        {
          title: "Geography & Society (भूगोल एवं समाज)",
          subtopics: "Physical Geography, Resource Distribution, Indian Social Structure & Contemporary Issues.",
        },
      ],
    },
  ];

  const handleExpandAll = (expand: boolean) => {
    setOpenItems((prev) => {
      const next = { ...prev };
      if (activeWing === "class5") {
        class5thTree.forEach((_, i) => {
          next[`class5-${i}`] = expand;
        });
      } else if (activeWing === "class6") {
        class6thTree.forEach((_, i) => {
          next[`class6-${i}`] = expand;
        });
      } else if (activeWing === "junior") {
        juniorTree.forEach((_, i) => {
          next[`junior-${i}`] = expand;
        });
      } else if (activeWing === "secondary") {
        secondaryTree.forEach((_, i) => {
          next[`secondary-${i}`] = expand;
        });
      } else if (activeWing === "senior") {
        seniorCommonTree.forEach((_, i) => {
          next[`senior-common-${i}`] = expand;
        });
        seniorStreamsTree.forEach((_, i) => {
          next[`senior-stream-${i}`] = expand;
        });
      }
      return next;
    });
  };

  return (
    <section
      id="syllabus"
      className={`${standalone ? "py-10 sm:py-14 bg-slate-50 min-h-dvh" : "bg-white py-16 sm:py-24 border-t border-slate-200"}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {standalone && (
          <nav className="mb-6 flex items-center gap-2 text-xs text-slate-500 no-print">
            <Link href="/" className="hover:text-navy-950 transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="font-semibold text-navy-950">Examination Syllabus</span>
          </nav>
        )}

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-navy-900 mb-2">
              <Sparkles className="h-3.5 w-3.5 text-blue-700" />
              <span>Chhattisgarh Board (SCERT) Curriculum</span>
            </div>
            {standalone ? (
              <h1 className="text-3xl font-extrabold tracking-tight text-navy-950 sm:text-5xl">
                VI-AET 2027: Examination Syllabus
              </h1>
            ) : (
              <h2 className="text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
                Examination Syllabus
              </h2>
            )}
            <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-slate-600">
              <span className="font-semibold text-navy-950">Class 5th to 12th</span>
              <span className="text-slate-300">/</span>
              <span>Hindi &amp; English Bilingual Paper</span>
              <span className="text-slate-300">/</span>
              <span>50 MCQs (60 Min)</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 self-start md:self-auto no-print">
            {standalone ? (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors"
              >
                <Printer className="h-3.5 w-3.5 text-slate-500" />
                <span>Print / PDF</span>
              </button>
            ) : (
              <Link
                href="/syllabus"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors"
              >
                <span>Full Page View</span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
              </Link>
            )}
            <button
              type="button"
              onClick={() => handleExpandAll(true)}
              className="rounded-lg bg-slate-100 hover:bg-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 transition-colors"
            >
              Expand All
            </button>
            <button
              type="button"
              onClick={() => handleExpandAll(false)}
              className="rounded-lg bg-slate-100 hover:bg-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 transition-colors"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Wing Tabs (Mobile-Friendly) */}
        <div className="mt-8 grid grid-cols-2 sm:flex sm:flex-row justify-center gap-2 sm:gap-2.5">
          {wings.map((wing) => {
            const isActive = activeWing === wing.key;
            return (
              <button
                key={wing.key}
                type="button"
                onClick={() => setActiveWing(wing.key)}
                className={`flex flex-col items-center justify-center rounded-xl border px-3.5 py-3 sm:px-5 sm:py-3.5 text-center transition-colors ${
                  isActive
                    ? "border-navy-900 bg-navy-900 text-white shadow-md ring-2 ring-navy-900/10"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100"
                }`}
              >
                <span className="text-xs sm:text-sm font-extrabold">{wing.label}</span>
                <span
                  className={`mt-0.5 text-[10px] sm:text-xs font-semibold ${
                    isActive ? "text-amber-300" : "text-slate-500"
                  }`}
                >
                  {wing.classes}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tree Syllabus Content Area */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-8 shadow-sm">
          {/* CLASS 5TH DEDICATED SCERT SYLLABUS */}
          {activeWing === "class5" && (
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-600 text-white">
                      <BookOpen className="h-3.5 w-3.5" />
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
                      छत्तीसगढ़ बोर्ड (SCERT) — कक्षा 5वीं संपूर्ण पाठ्यक्रम (2026-27)
                    </h3>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-slate-600">
                    Click any subject to view all chapters in tree structure (50 MCQs • 60 Minutes)
                  </p>
                </div>
                <span className="rounded-lg bg-emerald-100 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-900">
                  SCERT Chhattisgarh Official
                </span>
              </div>

              {/* Subject Tree Grid for Class 5th */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {class5thTree.map((card, idx) => {
                  const Icon = card.icon;
                  const itemId = `class5-${idx}`;
                  const isOpen = openItems[itemId] ?? false;

                  return (
                    <div
                      key={idx}
                      className={`rounded-2xl border transition-colors duration-200 bg-white overflow-hidden ${
                        isOpen
                          ? "border-emerald-400 shadow-md ring-1 ring-emerald-100"
                          : "border-slate-200/90 hover:border-slate-300 shadow-sm"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleItem(itemId)}
                        className="w-full text-left p-4.5 sm:p-5 flex items-center justify-between gap-3 focus:outline-none transition-colors hover:bg-slate-50/70"
                        aria-expanded={isOpen}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`inline-flex rounded-xl border p-2.5 shrink-0 ${card.bgLight}`}>
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <h4 className="text-sm font-extrabold text-navy-950 flex flex-wrap items-center gap-2">
                              <span>{card.subject}</span>
                              {card.badge && (
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200/60">
                                  {card.badge}
                                </span>
                              )}
                            </h4>
                            <p className="text-xs font-semibold text-slate-500">
                              {card.subject_hi}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="text-[10px] font-semibold text-slate-400 hidden sm:inline">
                            {isOpen ? "Close" : "Open"}
                          </span>
                          <div
                            className={`flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-600 motion-safe:transition-transform duration-200 ${
                              isOpen ? "rotate-180 bg-emerald-50 text-emerald-700" : ""
                            }`}
                          >
                            <ChevronDown className="h-4 w-4" />
                          </div>
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-5 pt-3 border-t border-slate-100 bg-slate-50/40">
                          {card.note && (
                            <p className="mb-3 text-[11px] font-medium text-amber-800 bg-amber-50 p-2.5 rounded-lg border border-amber-200/60 leading-relaxed">
                              {card.note}
                            </p>
                          )}
                          {card.chapters && (
                            <div className="space-y-1.5">
                              {card.chapters.map((ch, cIdx) => (
                                <div
                                  key={cIdx}
                                  className="relative pl-4 border-l-2 border-slate-200 hover:border-emerald-500 transition-colors py-0.5 group"
                                >
                                  <div className="absolute -left-[5px] top-2 h-2 w-2 rounded-full bg-emerald-600 ring-2 ring-white group-hover:scale-125 transition-transform" />
                                  <p className="text-xs font-semibold text-navy-950 leading-snug group-hover:text-emerald-700">
                                    {ch}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}
                          {card.branches && (
                            <div className="space-y-3">
                              {card.branches.map((branch, bIdx) => (
                                <div
                                  key={bIdx}
                                  className="relative pl-5 border-l-2 border-slate-200 hover:border-emerald-500 transition-colors"
                                >
                                  <div className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-emerald-600 ring-2 ring-white" />
                                  <p className="text-xs font-bold text-navy-900">
                                    {branch.title}
                                  </p>
                                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                                    {branch.subtopics}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* CLASS 6TH DEDICATED NEP SCERT SYLLABUS */}
          {activeWing === "class6" && (
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-600 text-white">
                      <BookOpen className="h-3.5 w-3.5" />
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold text-navy-950">
                      छत्तीसगढ़ बोर्ड (SCERT) — कक्षा 6वीं नया पाठ्यक्रम (2026-27 / NEP आधारित)
                    </h3>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-slate-600">
                    मल्हार, पूर्वी, दीपकम्, गणित प्रकाश, जिज्ञासा, सामाजिक अध्ययन एवं कौशल बोध
                  </p>
                </div>
                <span className="rounded-lg bg-blue-100 border border-blue-200 px-3 py-1 text-xs font-bold text-blue-900">
                  NEP 2020 Aligned SCERT
                </span>
              </div>

              {/* Subject Tree Grid for Class 6th */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {class6thTree.map((card, idx) => {
                  const Icon = card.icon;
                  const itemId = `class6-${idx}`;
                  const isOpen = openItems[itemId] ?? false;

                  return (
                    <div
                      key={idx}
                      className={`rounded-2xl border transition-colors duration-200 bg-white overflow-hidden ${
                        isOpen
                          ? "border-blue-400 shadow-md ring-1 ring-blue-100"
                          : "border-slate-200/90 hover:border-slate-300 shadow-sm"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleItem(itemId)}
                        className="w-full text-left p-4.5 sm:p-5 flex items-center justify-between gap-3 focus:outline-none transition-colors hover:bg-slate-50/70"
                        aria-expanded={isOpen}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`inline-flex rounded-xl border p-2.5 shrink-0 ${card.bgLight}`}>
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <h4 className="text-sm font-extrabold text-navy-950 flex flex-wrap items-center gap-2">
                              <span>{card.subject}</span>
                              {card.badge && (
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200/60">
                                  {card.badge}
                                </span>
                              )}
                            </h4>
                            <p className="text-xs font-semibold text-slate-500">
                              {card.subject_hi}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="text-[10px] font-semibold text-slate-400 hidden sm:inline">
                            {isOpen ? "Close" : "Open"}
                          </span>
                          <div
                            className={`flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-600 motion-safe:transition-transform duration-200 ${
                              isOpen ? "rotate-180 bg-blue-50 text-blue-700" : ""
                            }`}
                          >
                            <ChevronDown className="h-4 w-4" />
                          </div>
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-5 pt-3 border-t border-slate-100 bg-slate-50/40">
                          {card.note && (
                            <p className="mb-3 text-[11px] font-medium text-blue-800 bg-blue-50 p-2.5 rounded-lg border border-blue-200/60 leading-relaxed">
                              {card.note}
                            </p>
                          )}
                          {card.chapters && (
                            <div className="space-y-1.5">
                              {card.chapters.map((ch, cIdx) => (
                                <div
                                  key={cIdx}
                                  className="relative pl-4 border-l-2 border-slate-200 hover:border-blue-500 transition-colors py-0.5 group"
                                >
                                  <div className="absolute -left-[5px] top-2 h-2 w-2 rounded-full bg-blue-600 ring-2 ring-white group-hover:scale-125 transition-transform" />
                                  <p className="text-xs font-semibold text-navy-950 leading-snug group-hover:text-blue-700">
                                    {ch}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}
                          {card.branches && (
                            <div className="space-y-3">
                              {card.branches.map((branch, bIdx) => (
                                <div
                                  key={bIdx}
                                  className="relative pl-5 border-l-2 border-slate-200 hover:border-blue-500 transition-colors"
                                >
                                  <div className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-blue-600 ring-2 ring-white" />
                                  <p className="text-xs font-bold text-navy-900">
                                    {branch.title}
                                  </p>
                                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                                    {branch.subtopics}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* JUNIOR WING TREE (CLASS 7th – 8th) */}
          {activeWing === "junior" && (
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                <div>
                  <h3 className="text-xl font-extrabold text-navy-950">
                    Group 1: Junior Wing (Class 7th – 8th)
                  </h3>
                  <p className="text-xs font-semibold text-slate-600 sm:text-sm">
                    Click any subject to expand or collapse syllabus topics
                  </p>
                </div>
                <span className="rounded-lg bg-blue-100 px-3 py-1 text-xs font-bold text-navy-900">
                  Middle School Foundation
                </span>
              </div>

              {/* Subject Tree Grid */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {juniorTree.map((card, idx) => {
                  const Icon = card.icon;
                  const itemId = `junior-${idx}`;
                  const isOpen = openItems[itemId] ?? false;

                  return (
                    <div
                      key={idx}
                      className={`rounded-2xl border transition-colors duration-200 bg-white overflow-hidden ${
                        isOpen
                          ? "border-blue-300 shadow-md ring-1 ring-blue-100"
                          : "border-slate-200/90 hover:border-slate-300 shadow-sm"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleItem(itemId)}
                        className="w-full text-left p-4.5 sm:p-5 flex items-center justify-between gap-3 focus:outline-none transition-colors hover:bg-slate-50/70"
                        aria-expanded={isOpen}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`inline-flex rounded-xl border p-2.5 shrink-0 ${card.bgLight}`}>
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <h4 className="text-sm font-extrabold text-navy-950">
                              {card.subject}
                            </h4>
                            <p className="text-xs font-semibold text-slate-500">
                              {card.subject_hi}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="text-[10px] font-semibold text-slate-400 hidden sm:inline">
                            {isOpen ? "Close" : "Open"}
                          </span>
                          <div
                            className={`flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-600 motion-safe:transition-transform duration-200 ${
                              isOpen ? "rotate-180 bg-blue-50 text-blue-700" : ""
                            }`}
                          >
                            <ChevronDown className="h-4 w-4" />
                          </div>
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-5 pt-2 border-t border-slate-100 bg-slate-50/40">
                          <div className="space-y-3">
                            {card.branches?.map((branch, bIdx) => (
                              <div
                                key={bIdx}
                                className="relative pl-5 border-l-2 border-slate-200 hover:border-blue-400 transition-colors"
                              >
                                <div className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-blue-600 ring-2 ring-white" />
                                <p className="text-xs font-bold text-navy-900">
                                  {branch.title}
                                </p>
                                <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                                  {branch.subtopics}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* SECONDARY WING TREE (CLASS 9th – 10th) */}
          {activeWing === "secondary" && (
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                <div>
                  <h3 className="text-xl font-extrabold text-navy-950">
                    Group 2: Secondary Wing (Class 9th – 10th)
                  </h3>
                  <p className="text-xs font-semibold text-slate-600 sm:text-sm">
                    Click any subject to expand or collapse syllabus topics
                  </p>
                </div>
                <span className="rounded-lg bg-blue-100 px-3 py-1 text-xs font-bold text-navy-900">
                  Board Foundation &amp; Analytical Aptitude
                </span>
              </div>

              {/* Subject Tree Grid */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {secondaryTree.map((card, idx) => {
                  const Icon = card.icon;
                  const itemId = `secondary-${idx}`;
                  const isOpen = openItems[itemId] ?? false;

                  return (
                    <div
                      key={idx}
                      className={`rounded-2xl border transition-colors duration-200 bg-white overflow-hidden ${
                        isOpen
                          ? "border-blue-300 shadow-md ring-1 ring-blue-100"
                          : "border-slate-200/90 hover:border-slate-300 shadow-sm"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleItem(itemId)}
                        className="w-full text-left p-4.5 sm:p-5 flex items-center justify-between gap-3 focus:outline-none transition-colors hover:bg-slate-50/70"
                        aria-expanded={isOpen}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`inline-flex rounded-xl border p-2.5 shrink-0 ${card.bgLight}`}>
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <h4 className="text-sm font-extrabold text-navy-950">
                              {card.subject}
                            </h4>
                            <p className="text-xs font-semibold text-slate-500">
                              {card.subject_hi}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="text-[10px] font-semibold text-slate-400 hidden sm:inline">
                            {isOpen ? "Close" : "Open"}
                          </span>
                          <div
                            className={`flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-600 motion-safe:transition-transform duration-200 ${
                              isOpen ? "rotate-180 bg-blue-50 text-blue-700" : ""
                            }`}
                          >
                            <ChevronDown className="h-4 w-4" />
                          </div>
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-5 pt-2 border-t border-slate-100 bg-slate-50/40">
                          <div className="space-y-3">
                            {card.branches?.map((branch, bIdx) => (
                              <div
                                key={bIdx}
                                className="relative pl-5 border-l-2 border-slate-200 hover:border-blue-400 transition-colors"
                              >
                                <div className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-blue-600 ring-2 ring-white" />
                                <p className="text-xs font-bold text-navy-900">
                                  {branch.title}
                                </p>
                                <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                                  {branch.subtopics}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* SENIOR SECONDARY WING TREE (CLASS 11th – 12th) */}
          {activeWing === "senior" && (
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                <div>
                  <h3 className="text-xl font-extrabold text-navy-950">
                    Group 3: Senior Secondary Wing (Class 11th – 12th)
                  </h3>
                  <p className="text-xs font-semibold text-slate-600 sm:text-sm">
                    Compulsory Language + Aptitude Section &amp; Selected Stream Paper
                  </p>
                </div>
                <span className="rounded-lg bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                  5 Specialized Streams
                </span>
              </div>

              {/* Common Section Tree */}
              <div className="mb-8 rounded-2xl border border-blue-200 bg-blue-50/50 p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Layers className="h-4 w-4 text-blue-700" />
                  <h4 className="text-sm font-bold text-navy-950">
                    Part A: Common Compulsory Section (सभी Streams के लिए अनिवार्य)
                  </h4>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {seniorCommonTree.map((card, idx) => {
                    const itemId = `senior-common-${idx}`;
                    const isOpen = openItems[itemId] ?? false;

                    return (
                      <div
                        key={idx}
                        className={`rounded-xl border transition-colors duration-200 bg-white overflow-hidden ${
                          isOpen ? "border-blue-300 shadow-sm" : "border-blue-100"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleItem(itemId)}
                          className="w-full text-left p-3.5 flex items-center justify-between gap-2 hover:bg-slate-50/70 transition-colors"
                        >
                          <div>
                            <p className="text-xs font-bold text-navy-900">{card.subject}</p>
                            <p className="text-[11px] text-slate-500">{card.subject_hi}</p>
                          </div>
                          <div
                            className={`flex h-6 w-6 items-center justify-center rounded-md bg-slate-100 text-slate-500 motion-safe:transition-transform duration-200 shrink-0 ${
                              isOpen ? "rotate-180 bg-blue-50 text-blue-700" : ""
                            }`}
                          >
                            <ChevronDown className="h-3.5 w-3.5" />
                          </div>
                        </button>

                        {isOpen && (
                          <div className="p-3.5 pt-1 border-t border-slate-100 bg-slate-50/30">
                            <div className="space-y-2.5">
                              {card.branches?.map((b, bIdx) => (
                                <div key={bIdx} className="relative pl-4 border-l-2 border-blue-200">
                                  <div className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-blue-600 ring-2 ring-white" />
                                  <p className="text-[11px] font-bold text-navy-950">{b.title}</p>
                                  <p className="mt-0.5 text-[10px] text-slate-600 leading-relaxed">
                                    {b.subtopics}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Core Stream Section Trees */}
              <h4 className="text-sm font-bold text-navy-950 mb-4">
                Part B: Core Stream Section (Choose Any One Stream)
              </h4>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {seniorStreamsTree.map((st, idx) => {
                  const Icon = st.icon;
                  const itemId = `senior-stream-${idx}`;
                  const isOpen = openItems[itemId] ?? false;

                  return (
                    <div
                      key={idx}
                      className={`rounded-2xl border transition-colors duration-200 bg-white overflow-hidden ${
                        isOpen
                          ? "border-amber-400 shadow-md ring-1 ring-amber-100"
                          : "border-slate-200/90 hover:border-slate-300 shadow-sm"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleItem(itemId)}
                        className="w-full text-left p-4.5 sm:p-5 flex items-center justify-between gap-3 focus:outline-none transition-colors hover:bg-slate-50/70"
                        aria-expanded={isOpen}
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700 border border-amber-200 shrink-0">
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <h5 className="text-sm font-extrabold text-navy-950">{st.title}</h5>
                            <p className="text-xs font-semibold text-slate-500">{st.stream_hi}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="text-[10px] font-semibold text-slate-400 hidden sm:inline">
                            {isOpen ? "Close" : "Open"}
                          </span>
                          <div
                            className={`flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-600 motion-safe:transition-transform duration-200 ${
                              isOpen ? "rotate-180 bg-amber-50 text-amber-700" : ""
                            }`}
                          >
                            <ChevronDown className="h-4 w-4" />
                          </div>
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-5 pt-2 border-t border-slate-100 bg-amber-50/20">
                          <div className="space-y-3">
                            {st.branches.map((b, bIdx) => (
                              <div
                                key={bIdx}
                                className="relative pl-5 border-l-2 border-amber-200 hover:border-amber-500 transition-colors"
                              >
                                <div className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-amber-600 ring-2 ring-white" />
                                <p className="text-xs font-bold text-navy-900">{b.title}</p>
                                <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                                  {b.subtopics}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
        {standalone && (
          <div className="mt-14 rounded-2xl bg-navy-950 p-6 text-white sm:p-8 no-print">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-lg font-bold sm:text-xl">
                  Register for VI-AET 2027
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Nishulk Sansthanik Panjikaran (School Registration) evam Student Self-Registration open hai.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/school-register"
                  className="flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-navy-950 transition-colors hover:bg-amber-400"
                >
                  <School className="h-4 w-4" />
                  <span>Register School</span>
                </Link>
                <Link
                  href="/student-register"
                  className="flex items-center gap-2 rounded-xl border border-slate-700 bg-navy-900 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-navy-800"
                >
                  <UserCheck className="h-4 w-4 text-blue-400" />
                  <span>Student Registration</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
