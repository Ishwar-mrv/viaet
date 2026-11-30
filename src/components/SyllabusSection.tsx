"use client";

import React, { useState, useMemo } from "react";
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
  ChevronDown,
  BookOpen,
  Printer,
  ExternalLink,
  School,
  UserCheck,
  Search,
  X,
  Filter,
  GraduationCap,
  Sparkles,
} from "lucide-react";

export type ClassKey = "5" | "6" | "7" | "8" | "9" | "10" | "11" | "12";
export type BoardKey = "all" | "cgboard" | "cbse";

interface TreeBranch {
  title: string;
  subtopics: string;
}

interface SubjectTreeCard {
  id: string;
  subject: string;
  subject_hi: string;
  boardBadge?: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  bgLight: string;
  badge?: string;
  note?: string;
  chapters?: string[];
  branches?: TreeBranch[];
}

export default function SyllabusSection({ standalone = false }: { standalone?: boolean }) {
  // 1. Choose Class: 5th through 12th
  const [selectedClass, setSelectedClass] = useState<ClassKey>("5");

  // 2. Choose Board / Syllabus: All, CG Board (SCERT), or CBSE (NCERT)
  const [selectedBoard, setSelectedBoard] = useState<BoardKey>("all");

  // 3. Choose Subject: 'all' or specific subject ID
  const [selectedSubject, setSelectedSubject] = useState<string>("all");

  // 4. Chapter search query
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Accordion open/close state
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    "c5-cg-hindi": true,
    "c5-cbse-hindi": true,
    "c6-hindi": true,
    "c7-maths": true,
    "c8-maths": true,
    "c9-maths": true,
    "c10-maths": true,
    "c11-pcm": true,
    "c12-pcm": true,
  });

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleClassChange = (newClass: ClassKey) => {
    setSelectedClass(newClass);
    setSelectedSubject("all");
    setSearchQuery("");
  };

  const handleBoardChange = (newBoard: BoardKey) => {
    setSelectedBoard(newBoard);
    setSelectedSubject("all");
    setSearchQuery("");
  };

  // Class definitions with stage information
  const classOptions: { key: ClassKey; label: string; stage: string; shortBadge: string }[] = [
    { key: "5", label: "Class 5th", stage: "Primary Stage", shortBadge: "Primary" },
    { key: "6", label: "Class 6th", stage: "Middle Stage (NEP)", shortBadge: "NEP NCF" },
    { key: "7", label: "Class 7th", stage: "Middle Stage", shortBadge: "Junior" },
    { key: "8", label: "Class 8th", stage: "Middle Stage", shortBadge: "Junior" },
    { key: "9", label: "Class 9th", stage: "Secondary Stage", shortBadge: "Secondary" },
    { key: "10", label: "Class 10th", stage: "Secondary Board", shortBadge: "Board Prep" },
    { key: "11", label: "Class 11th", stage: "Senior Secondary", shortBadge: "5 Streams" },
    { key: "12", label: "Class 12th", stage: "Senior Secondary", shortBadge: "5 Streams" },
  ];

  // Board definitions
  const boardOptions: { key: BoardKey; label: string; sublabel: string; badge: string }[] = [
    {
      key: "all",
      label: "All Boards / Unified",
      sublabel: "VI-AET Common Bilingual Exam Pattern",
      badge: "Common Core",
    },
    {
      key: "cgboard",
      label: "CG Board (SCERT)",
      sublabel: "छत्तीसगढ़ माध्यमिक शिक्षा मण्डल एवं SCERT",
      badge: "SCERT CG",
    },
    {
      key: "cbse",
      label: "CBSE Board (NCERT)",
      sublabel: "केंद्रीय माध्यमिक शिक्षा बोर्ड एवं NCERT",
      badge: "NCERT CBSE",
    },
  ];

  /* =========================================================================
     CLASS 5TH DATA: CG SCERT & CBSE NCERT
  ========================================================================= */
  const class5CgCards: SubjectTreeCard[] = [
    {
      id: "c5-cg-hindi",
      subject: "1. हिन्दी (हिन्दी, छत्तीसगढ़ी एवं संस्कृत)",
      subject_hi: "कुल 26 पाठ · SCERT छत्तीसगढ़ पाठ्यपुस्तक",
      boardBadge: "CG SCERT",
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
        "21. प्रेरक प्रसंग एवं सुवचन",
        "22. पर्यावरण संरक्षण",
        "23. बाल मेला",
        "24. खेल-कूद एवं योग",
        "25. हमारा सुंदर छत्तीसगढ़",
        "26. विदाई का दिन",
      ],
    },
    {
      id: "c5-cg-english",
      subject: "2. English Reader",
      subject_hi: "Total 16 Chapters · SCERT CG English Reader",
      boardBadge: "CG SCERT",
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
      id: "c5-cg-maths",
      subject: "3. गणित / Mathematics",
      subject_hi: "कुल 23 पाठ · छत्तीसगढ़ बोर्ड गणित",
      boardBadge: "CG SCERT",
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
      id: "c5-cg-evs",
      subject: "4. पर्यावरण अध्ययन / EVS",
      subject_hi: "कुल 31 पाठ · हमारा पर्यावरण एवं छत्तीसगढ़",
      boardBadge: "CG SCERT",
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
      id: "c5-cg-extra",
      subject: "5. अतिरिक्त विषय (Co-curricular & IT)",
      subject_hi: "सामान्य ज्ञान, कंप्यूटर शिक्षा, कला एवं योग",
      boardBadge: "CG SCERT",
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

  const class5CbseCards: SubjectTreeCard[] = [
    {
      id: "c5-cbse-hindi",
      subject: "1. Hindi (रिमझिम / Rimjhim)",
      subject_hi: "कुल 18 पाठ · NCERT CBSE पाठ्यपुस्तक",
      boardBadge: "CBSE NCERT",
      icon: Languages,
      accentColor: "border-amber-500 bg-amber-500 text-amber-600",
      bgLight: "bg-amber-50 text-amber-700 border-amber-200",
      badge: "18 Chapters",
      chapters: [
        "1. राख की रस्सी (लोककथा)",
        "2. फसलों के त्योहार (लेख)",
        "3. खिलौनेवाला (कविता)",
        "4. नन्हा फनकार (कहानी)",
        "5. जहाँ चाह वहाँ राह (लेख)",
        "6. चिट्ठी का सफर (लेख)",
        "7. डाकिए की कहानी, कँवरसिंह की जुबानी (भेंटवार्ता)",
        "8. वे दिन भी क्या दिन थे (विज्ञान कथा)",
        "9. एक माँ की बेबसी (कविता)",
        "10. एक दिन की बादशाहत (कहानी)",
        "11. चावल की रोटियाँ (नाटक)",
        "12. गुरु और चेला (कविता)",
        "13. स्वामी की दादी (कहानी)",
        "14. बाघ आया उस रात (कविता)",
        "15. बिशन की दिलेरी (कहानी)",
        "16. पानी रे पानी (लेख)",
        "17. छोटी-सी हमारी नदी (कविता)",
        "18. चुनौती हिमालय की (यात्रा वर्णन)",
      ],
    },
    {
      id: "c5-cbse-english",
      subject: "2. English (Marigold)",
      subject_hi: "Total 16 Core Chapters / Units · NCERT Marigold",
      boardBadge: "CBSE NCERT",
      icon: Languages,
      accentColor: "border-blue-500 bg-blue-500 text-blue-600",
      bgLight: "bg-blue-50 text-blue-700 border-blue-200",
      badge: "16 Chapters",
      chapters: [
        "1. Ice-cream Man & Wonderful Waste",
        "2. Teamwork & Flying Together",
        "3. My Shadow & Robinson Crusoe",
        "4. Crying & My Elder Brother",
        "5. The Lazy Frog & Rip Van Winkle",
        "6. Class Discussion & The Talkative Barber",
        "7. Topsy-turvy Land & Gulliver's Travels",
        "8. Nobody's Friend & The Little Bully",
        "9. Sing a Song of People & Around the World",
        "10. Malu Bhalu & Who Will Be Ningthou?",
        "11. Reading Comprehension & Unseen Passage",
        "12. English Grammar: Nouns, Pronouns & Verbs",
        "13. Adjectives, Adverbs & Prepositions",
        "14. Tenses: Simple Present, Past & Future",
        "15. Antonyms, Synonyms & Homophones",
        "16. Paragraph & Short Story Writing",
      ],
    },
    {
      id: "c5-cbse-maths",
      subject: "3. Mathematics (Math-Magic)",
      subject_hi: "Total 14 Chapters · NCERT Math-Magic",
      boardBadge: "CBSE NCERT",
      icon: Calculator,
      accentColor: "border-emerald-500 bg-emerald-500 text-emerald-600",
      bgLight: "bg-emerald-50 text-emerald-700 border-emerald-200",
      badge: "14 Chapters",
      chapters: [
        "1. The Fish Tale",
        "2. Shapes and Angles",
        "3. How Many Squares?",
        "4. Parts and Wholes (Fractions)",
        "5. Does It Look the Same? (Symmetry)",
        "6. Be My Multiple, I'll Be Your Factor",
        "7. Can You See the Pattern?",
        "8. Mapping Your Way",
        "9. Boxes and Sketches",
        "10. Tenths and Hundredths (Decimals)",
        "11. Area and its Boundary (Perimeter & Area)",
        "12. Smart Charts (Data Handling)",
        "13. Ways to Multiply and Divide",
        "14. How Big? How Heavy? (Volume & Weight)",
      ],
    },
    {
      id: "c5-cbse-evs",
      subject: "4. Environmental Studies (Looking Around)",
      subject_hi: "Total 22 Chapters · NCERT Looking Around",
      boardBadge: "CBSE NCERT",
      icon: FlaskConical,
      accentColor: "border-purple-500 bg-purple-500 text-purple-600",
      bgLight: "bg-purple-50 text-purple-700 border-purple-200",
      badge: "22 Chapters",
      chapters: [
        "1. Super Senses",
        "2. A Snake Charmer's Story",
        "3. From Tasting to Digesting",
        "4. Mangoes Round the Year",
        "5. Seeds and Seeds",
        "6. Every Drop Counts (Water Conservation)",
        "7. Experiments with Water",
        "8. A Treat for Mosquitoes",
        "9. Up You Go! (Mountaineering)",
        "10. Walls Tell Stories (Historical Monuments)",
        "11. Sunita in Space",
        "12. What If It Finishes...? (Fuels & Energy)",
        "13. A Shelter so High!",
        "14. When the Earth Shook! (Earthquakes)",
        "15. Blow Hot, Blow Cold",
        "16. Who Will Do this Work? (Cleanliness)",
        "17. Across the Wall (Gender & Sports)",
        "18. No Place for Us? (Displacement)",
        "19. A Seed Tells a Farmer's Story",
        "20. Whose Forests?",
        "21. Like Father, Like Daughter (Genetics & Family)",
        "22. On the Move Again (Community Life)",
      ],
    },
    {
      id: "c5-cbse-aptitude",
      subject: "5. Mental Ability & Computer Literacy",
      subject_hi: "तर्कशक्ति एवं बुनियादी कंप्यूटर ज्ञान",
      boardBadge: "CBSE NCERT",
      icon: Cpu,
      accentColor: "border-indigo-500 bg-indigo-500 text-indigo-600",
      bgLight: "bg-indigo-50 text-indigo-700 border-indigo-200",
      badge: "Aptitude",
      chapters: [
        "1. Number & Alphabet Series (संख्या व वर्णमाला श्रृंखला)",
        "2. Figure Analogy & Classification (सादृश्यता व वर्गीकरण)",
        "3. Coding-Decoding & Direction Test",
        "4. Computer Hardware, Windows Basics & Cyber Safety",
      ],
    },
  ];

  /* =========================================================================
     CLASS 6TH DATA: NEP ALIGNED (CG SCERT & CBSE COMMON)
  ========================================================================= */
  const class6Cards: SubjectTreeCard[] = [
    {
      id: "c6-hindi",
      subject: "1. हिन्दी (मल्हार - Malhar)",
      subject_hi: "कुल 14 पाठ · NEP 2020 आधारित नवीन पाठ्यपुस्तक",
      boardBadge: "NEP Aligned",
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
      id: "c6-english",
      subject: "2. English (Poorvi - पूर्वी)",
      subject_hi: "Total 16 Chapters · NEP 2020 English Reader",
      boardBadge: "NEP Aligned",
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
      id: "c6-sanskrit",
      subject: "3. संस्कृत (दीपकम् - Deepakam)",
      subject_hi: "कुल 15 पाठ · व्यावहारिक एवं नैतिक संस्कृत",
      boardBadge: "NEP Aligned",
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
        "13. मधुरा प्रभातवेला",
        "14. सूक्तयः (सुभाषितानि)",
        "15. परिशिष्टम् - शब्दरूपाणि एवं धातुरूपाणि",
      ],
    },
    {
      id: "c6-maths",
      subject: "4. गणित (गणित प्रकाश / Ganita Prakash)",
      subject_hi: "कुल 10 अध्याय · NCERT / SCERT 2026-27",
      boardBadge: "NEP Aligned",
      icon: Calculator,
      accentColor: "border-emerald-500 bg-emerald-500 text-emerald-600",
      bgLight: "bg-emerald-50 text-emerald-700 border-emerald-200",
      badge: "कुल 10 अध्याय",
      chapters: [
        "1. Patterns in Mathematics (गणित में प्रतिरूप)",
        "2. Lines and Angles (रेखाएँ और कोण)",
        "3. Number Play (संख्या खेल)",
        "4. Data Handling and Presentation (आँकड़ों का प्रबंधन)",
        "5. Prime Time (अभाज्य संख्याएँ एवं गुणनखंड)",
        "6. Perimeter and Area (परिमाप और क्षेत्रफल)",
        "7. Fractions (भिन्न)",
        "8. Playing with Constructions (रचनाओं का खेल)",
        "9. Symmetry (सममिति)",
        "10. The Other Side of Zero (शून्य के दूसरी ओर: पूर्णांक)",
      ],
    },
    {
      id: "c6-science",
      subject: "5. विज्ञान (जिज्ञासा / Curiosity)",
      subject_hi: "कुल 12 अध्याय · Integrated Natural Science",
      boardBadge: "NEP Aligned",
      icon: FlaskConical,
      accentColor: "border-purple-500 bg-purple-500 text-purple-600",
      bgLight: "bg-purple-50 text-purple-700 border-purple-200",
      badge: "कुल 12 अध्याय",
      chapters: [
        "1. The Wonderful World of Science (विज्ञान की अद्भुत दुनिया)",
        "2. Diversity in the Living World (सजीव जगत में विविधता)",
        "3. Mindful Eating: A Path to a Healthy Body (संतुलित आहार)",
        "4. Exploring Magnets (चुंबकों की खोज)",
        "5. Measurement of Length and Motion (मापन एवं गति)",
        "6. Materials Around Us (हमारे आस-पास के पदार्थ)",
        "7. Temperature and its Measurement (तापमान एवं इसका मापन)",
        "8. A Journey through States of Water (जल की अवस्थाएँ)",
        "9. Methods of Separation in Everyday Life (पृथक्करण की विधियाँ)",
        "10. Living Creatures: Exploring their Characteristics (सजीवों के लक्षण)",
        "11. Nature's Treasures (प्रकृति के उपहार)",
        "12. Beyond Earth (पृथ्वी से परे: अंतरिक्ष)",
      ],
    },
    {
      id: "c6-social",
      subject: "6. सामाजिक विज्ञान (हमारे समाज की खोज)",
      subject_hi: "कुल 15 अध्याय · Exploring Society: India & Beyond",
      boardBadge: "NEP Aligned",
      icon: Landmark,
      accentColor: "border-rose-500 bg-rose-500 text-rose-600",
      bgLight: "bg-rose-50 text-rose-700 border-rose-200",
      badge: "कुल 15 अध्याय",
      chapters: [
        "1. Locating Places on the Earth (पृथ्वी पर स्थानों का निर्धारण)",
        "2. Oceans and Continents (महासागर एवं महाद्वीप)",
        "3. Landforms and Life (स्थलरूप और जीवन)",
        "4. Timeline and Historical Sources (समय रेखा एवं ऐतिहासिक स्रोत)",
        "5. India, That Is Bharat (भारतवर्ष)",
        "6. The Beginnings of Indian Civilisation (भारतीय सभ्यता की शुरुआत)",
        "7. India's Cultural Roots (भारत की सांस्कृतिक जड़ें)",
        "8. Unity in Diversity (विविधता में एकता)",
        "9. Family and Community (परिवार एवं समुदाय)",
        "10. Grassroots Democracy Part 1: Governance in Villages (ग्राम पंचायत)",
        "11. Grassroots Democracy Part 2: Governance in Towns (नगर पालिका)",
        "12. Economic Activities Around Us (हमारे आस-पास की आर्थिक गतिविधियाँ)",
        "13. The Value of Work (श्रम का महत्व)",
        "14. छत्तीसगढ़ का ऐतिहासिक एवं सांस्कृतिक वैभव",
        "15. प्राकृतिक संपदा एवं छत्तीसगढ़ के जलस्रोत",
      ],
    },
    {
      id: "c6-cocurricular",
      subject: "7. कौशल बोध एवं कंप्यूटर शिक्षा",
      subject_hi: "Vocational Skills & Digital Literacy",
      boardBadge: "NEP Aligned",
      icon: Cpu,
      accentColor: "border-indigo-500 bg-indigo-500 text-indigo-600",
      bgLight: "bg-indigo-50 text-indigo-700 border-indigo-200",
      badge: "Skill Course",
      chapters: [
        "1. कंप्यूटर का परिचय एवं हार्डवेयर घटक (Computer & Peripherals)",
        "2. ऑपरेटिंग सिस्टम एवं फाइल्स/फोल्डर प्रबंधन (Windows Basics)",
        "3. वर्ड प्रोसेसिंग एवं डिजिटल टाइपिंग (Word Basics)",
        "4. साइबर सुरक्षा एवं डिजिटल नागरिकता (Cyber Safety & Netiquettes)",
      ],
    },
  ];

  /* =========================================================================
     CLASS 7TH DATA
  ========================================================================= */
  const class7Cards: SubjectTreeCard[] = [
    {
      id: "c7-hindi",
      subject: "1. हिन्दी (वसंत भाग-2 एवं व्याकरण)",
      subject_hi: "कुल 19 पाठ एवं व्यावहारिक भाषा ज्ञान",
      boardBadge: "Class 7th",
      icon: Languages,
      accentColor: "border-amber-500 bg-amber-500 text-amber-600",
      bgLight: "bg-amber-50 text-amber-700 border-amber-200",
      badge: "19 Chapters",
      chapters: [
        "1. हम पंछी उन्मुक्त गगन के",
        "2. दादी माँ",
        "3. हिमालय की बेटियां",
        "4. कठपुतली",
        "5. मिठाईवाला",
        "6. रक्त और हमारा शरीर",
        "7. पापा खो गए",
        "8. शाम एक किसान",
        "9. चिड़िया की बच्ची",
        "10. अपूर्व अनुभव",
        "11. रहीम के दोहे",
        "12. कंचा",
        "13. एक तिनका",
        "14. खानपान की बदलती तस्वीर",
        "15. नीलकंठ",
        "16. भोर और बरखा",
        "17. वीर कुंवर सिंह",
        "18. संघर्ष के कारण मैं तुनुकमिज़ाज हो गया",
        "19. व्याकरण: संधि, समास, उपसर्ग, प्रत्यय, विलोम व मुहावरे",
      ],
    },
    {
      id: "c7-english",
      subject: "2. English (Honeycomb & Grammar)",
      subject_hi: "Total 14 Chapters & Advanced Grammar",
      boardBadge: "Class 7th",
      icon: Languages,
      accentColor: "border-blue-500 bg-blue-500 text-blue-600",
      bgLight: "bg-blue-50 text-blue-700 border-blue-200",
      badge: "14 Chapters",
      chapters: [
        "1. Three Questions & The Squirrel",
        "2. A Gift of Chappals & The Rebel",
        "3. Gopal and the Hilsa Fish & The Shed",
        "4. The Ashes That Made Trees Bloom & Chivvy",
        "5. Quality & Trees",
        "6. Expert Detectives & Mystery of the Talking Fan",
        "7. The Invention of Vita-Wonk & Meadow Surprises",
        "8. Fire: Friend and Foe",
        "9. A Bicycle in Good Repair",
        "10. The Story of Cricket",
        "11. Grammar: Modals, Conjunctions & Prepositions",
        "12. Active & Passive Voice Basics",
        "13. Direct & Indirect Speech Introduction",
        "14. Notice Writing, Diary Entry & Comprehension",
      ],
    },
    {
      id: "c7-maths",
      subject: "3. गणित / Mathematics",
      subject_hi: "कुल 13 अध्याय · अंकगणित, बीजगणित एवं रेखागणित",
      boardBadge: "Class 7th",
      icon: Calculator,
      accentColor: "border-emerald-500 bg-emerald-500 text-emerald-600",
      bgLight: "bg-emerald-50 text-emerald-700 border-emerald-200",
      badge: "13 Chapters",
      chapters: [
        "1. Integers (पूर्णांक)",
        "2. Fractions and Decimals (भिन्न एवं दशमलव)",
        "3. Data Handling (आँकड़ों का प्रबंधन)",
        "4. Simple Equations (सरल समीकरण)",
        "5. Lines and Angles (रेखा एवं कोण)",
        "6. The Triangle and its Properties (त्रिभुज और उसके गुण)",
        "7. Comparing Quantities (राशियों की तुलना: लाभ-हानि व प्रतिशत)",
        "8. Rational Numbers (परिमेय संख्याएँ)",
        "9. Practical Geometry (प्रायोगिक ज्यामिति)",
        "10. Perimeter and Area (परिमाप और क्षेत्रफल)",
        "11. Algebraic Expressions (बीजीय व्यंजक)",
        "12. Exponents and Powers (घातांक और घात)",
        "13. Symmetry & Visualising Solid Shapes (सममिति)",
      ],
    },
    {
      id: "c7-science",
      subject: "4. विज्ञान / Science",
      subject_hi: "कुल 13 अध्याय · भौतिकी, रसायन एवं जीव विज्ञान",
      boardBadge: "Class 7th",
      icon: FlaskConical,
      accentColor: "border-purple-500 bg-purple-500 text-purple-600",
      bgLight: "bg-purple-50 text-purple-700 border-purple-200",
      badge: "13 Chapters",
      chapters: [
        "1. Nutrition in Plants (पादपों में पोषण)",
        "2. Nutrition in Animals (प्राणियों में पोषण)",
        "3. Heat (ऊष्मा एवं ताप)",
        "4. Acids, Bases and Salts (अम्ल, क्षारक और लवण)",
        "5. Physical and Chemical Changes (भौतिक एवं रासायनिक परिवर्तन)",
        "6. Respiration in Organisms (जीवों में श्वसन)",
        "7. Transportation in Animals and Plants (परिसंचरण तंत्र)",
        "8. Reproduction in Plants (पादप में जनन)",
        "9. Motion and Time (गति एवं समय)",
        "10. Electric Current and its Effects (विद्युत धारा और इसके प्रभाव)",
        "11. Light (प्रकाश एवं दर्पण)",
        "12. Forests: Our Lifeline (वन: हमारी जीवन रेखा)",
        "13. Wastewater Story (अपशिष्ट जल की कहानी)",
      ],
    },
    {
      id: "c7-social",
      subject: "5. सामाजिक विज्ञान / Social Science",
      subject_hi: "इतिहास, भूगोल एवं सामाजिक व राजनीतिक जीवन",
      boardBadge: "Class 7th",
      icon: Landmark,
      accentColor: "border-rose-500 bg-rose-500 text-rose-600",
      bgLight: "bg-rose-50 text-rose-700 border-rose-200",
      badge: "Social Studies",
      chapters: [
        "1. Our Pasts II: New Kings and Kingdoms, Delhi Sultans, Mughals",
        "2. Architecture, Towns, Traders and Craftspersons",
        "3. Our Environment: Inside our Earth, Air, Water & Natural Vegetation",
        "4. Human Environment Interactions: Tropical & Subtropical Regions",
        "5. On Equality & State Government (Role of Health & Governance)",
        "6. Gender, Media & Advertising in Society",
        "7. Chhattisgarh State Heritage, Tribes & Forest Economy",
      ],
    },
    {
      id: "c7-aptitude",
      subject: "6. Mental Ability & IT Literacy",
      subject_hi: "तर्कशक्ति, मानसिक क्षमता एवं कंप्यूटर अनुप्रयोग",
      boardBadge: "Class 7th",
      icon: Cpu,
      accentColor: "border-indigo-500 bg-indigo-500 text-indigo-600",
      bgLight: "bg-indigo-50 text-indigo-700 border-indigo-200",
      badge: "Aptitude",
      chapters: [
        "1. Verbal Reasoning: Analogy, Blood Relations, Direction Sense",
        "2. Non-Verbal Reasoning: Mirror Images, Paper Folding, Series",
        "3. Number Systems, Missing Characters & Venn Diagrams",
        "4. Fundamentals of Computers, MS Office & Internet Safety",
      ],
    },
  ];

  /* =========================================================================
     CLASS 8TH DATA
  ========================================================================= */
  const class8Cards: SubjectTreeCard[] = [
    {
      id: "c8-hindi",
      subject: "1. हिन्दी (वसंत भाग-3 एवं व्याकरण)",
      subject_hi: "कुल 17 पाठ एवं भाषा सौंदर्य",
      boardBadge: "Class 8th",
      icon: Languages,
      accentColor: "border-amber-500 bg-amber-500 text-amber-600",
      bgLight: "bg-amber-50 text-amber-700 border-amber-200",
      badge: "17 Chapters",
      chapters: [
        "1. ध्वनि (कविता - सूर्यकांत त्रिपाठी निराला)",
        "2. लाख की चूड़ियाँ",
        "3. बस की यात्रा (व्यंग्य - हरिशंकर परसाई)",
        "4. दीवानों की हस्ती",
        "5. चिट्ठियों की अनूठी दुनिया",
        "6. भगवान के डाकिए (रामधारी सिंह दिनकर)",
        "7. क्या निराश हुआ जाए (हजारीप्रसाद द्विवेदी)",
        "8. यह सबसे कठिन समय नहीं",
        "9. कबीर की साखियाँ",
        "10. कामचोर",
        "11. सुदामा चरित",
        "12. जहाँ पहिया है",
        "13. अकबरी लोटा",
        "14. सूर के पद",
        "15. पानी की कहानी",
        "16. बाज और साँप",
        "17. टोपी एवं व्यावहारिक व्याकरण",
      ],
    },
    {
      id: "c8-english",
      subject: "2. English (Honeydew & Grammar)",
      subject_hi: "Total 14 Chapters & Composition",
      boardBadge: "Class 8th",
      icon: Languages,
      accentColor: "border-blue-500 bg-blue-500 text-blue-600",
      bgLight: "bg-blue-50 text-blue-700 border-blue-200",
      badge: "14 Chapters",
      chapters: [
        "1. The Best Christmas Present in the World & The Ant and the Cricket",
        "2. The Tsunami & Geography Lesson",
        "3. Glimpses of the Past & Macavity: The Mystery Cat",
        "4. Bepin Choudhury's Lapse of Memory & The Last Bargain",
        "5. The Summit Within & The School Boy",
        "6. This is Jody's Fawn",
        "7. A Visit to Cambridge",
        "8. A Short Monsoon Diary & On the Grasshopper and Cricket",
        "9. Grammar: Clauses (Noun, Adverb, Relative)",
        "10. Conditionals & Reported Speech",
        "11. Active and Passive Voice Mastery",
        "12. Vocabulary: Phrasal Verbs & Collocations",
        "13. Letter Writing (Formal & Informal)",
        "14. Analytical Paragraph & Story Writing",
      ],
    },
    {
      id: "c8-maths",
      subject: "3. गणित / Mathematics",
      subject_hi: "कुल 13 अध्याय · बीजगणित, क्षेत्रमिति व सांख्यिकी",
      boardBadge: "Class 8th",
      icon: Calculator,
      accentColor: "border-emerald-500 bg-emerald-500 text-emerald-600",
      bgLight: "bg-emerald-50 text-emerald-700 border-emerald-200",
      badge: "13 Chapters",
      chapters: [
        "1. Rational Numbers (परिमेय संख्याएँ)",
        "2. Linear Equations in One Variable (एक चर वाले रैखिक समीकरण)",
        "3. Understanding Quadrilaterals (चतुर्भुजों को समझना)",
        "4. Data Handling (आँकड़ों का प्रबंधन: पाई चार्ट व प्रायिकता)",
        "5. Squares and Square Roots (वर्ग और वर्गमूल)",
        "6. Cubes and Cube Roots (घन और घनमूल)",
        "7. Comparing Quantities (चक्रवृद्धि ब्याज व बट्टा)",
        "8. Algebraic Expressions and Identities (बीजीय व्यंजक एवं सर्वसमिकाएँ)",
        "9. Mensuration (क्षेत्रमिति: पृष्ठीय क्षेत्रफल एवं आयतन)",
        "10. Exponents and Powers (घातांक और घात)",
        "11. Direct and Inverse Proportions (सीधा और प्रतिलोम समानुपात)",
        "12. Factorisation (गुणनखंडन)",
        "13. Introduction to Graphs (आलेखों से परिचय)",
      ],
    },
    {
      id: "c8-science",
      subject: "4. विज्ञान / Science",
      subject_hi: "कुल 13 अध्याय · भौतिक, रासायनिक एवं जैविक विज्ञान",
      boardBadge: "Class 8th",
      icon: FlaskConical,
      accentColor: "border-purple-500 bg-purple-500 text-purple-600",
      bgLight: "bg-purple-50 text-purple-700 border-purple-200",
      badge: "13 Chapters",
      chapters: [
        "1. Crop Production and Management (फसल उत्पादन एवं प्रबंध)",
        "2. Microorganisms: Friend and Foe (सूक्ष्मजीव: मित्र एवं शत्रु)",
        "3. Coal and Petroleum (कोयला और पेट्रोलियम)",
        "4. Combustion and Flame (दहन और ज्वाला)",
        "5. Conservation of Plants and Animals (पौधे एवं जंतुओं का संरक्षण)",
        "6. Reproduction in Animals (जंतुओं में जनन)",
        "7. Reaching the Age of Adolescence (किशोरावस्था की ओर)",
        "8. Force and Pressure (बल तथा दाब)",
        "9. Friction (घर्षण)",
        "10. Sound (ध्वनि एवं कंपन)",
        "11. Chemical Effects of Electric Current (विद्युत धारा के रासायनिक प्रभाव)",
        "12. Some Natural Phenomena (कुछ प्राकृतिक परिघटनाएँ: तड़ित व भूकंप)",
        "13. Light (प्रकाश: परावर्तन, नेत्र संरचना व दृष्टि दोष)",
      ],
    },
    {
      id: "c8-social",
      subject: "5. सामाजिक विज्ञान / Social Science",
      subject_hi: "इतिहास (आधुनिक भारत), संसाधन व न्यायपालिका",
      boardBadge: "Class 8th",
      icon: Landmark,
      accentColor: "border-rose-500 bg-rose-500 text-rose-600",
      bgLight: "bg-rose-50 text-rose-700 border-rose-200",
      badge: "Social Studies",
      chapters: [
        "1. How, When and Where & From Trade to Territory (1857 Revolt)",
        "2. Civilising the 'Native', Educating the Nation & Women Reform",
        "3. The Making of the National Movement: 1870s–1947",
        "4. Resources, Land, Soil, Water, Natural Vegetation & Wildlife",
        "5. Agriculture & Industries (Comparative Geography)",
        "6. Human Resources & Population Dynamics",
        "7. The Indian Constitution, Secularism, Parliament & Judiciary",
        "8. Understanding Marginalisation & Confronting Injustice",
      ],
    },
    {
      id: "c8-aptitude",
      subject: "6. Aptitude & Computer Science",
      subject_hi: "तार्किक योग्यता एवं कंप्यूटर प्रौद्योगिकी",
      boardBadge: "Class 8th",
      icon: Cpu,
      accentColor: "border-indigo-500 bg-indigo-500 text-indigo-600",
      bgLight: "bg-indigo-50 text-indigo-700 border-indigo-200",
      badge: "Aptitude",
      chapters: [
        "1. Coding-Decoding, Mathematical Operations & Venn Diagrams",
        "2. Seating Arrangement, Direction Sense & Syllogism",
        "3. Spatial Reasoning: Cube, Dice & Embedded Figures",
        "4. Computer Networks, Internet Protocols, HTML & Cyber Ethics",
      ],
    },
  ];

  /* =========================================================================
     CLASS 9TH DATA
  ========================================================================= */
  const class9Cards: SubjectTreeCard[] = [
    {
      id: "c9-hindi",
      subject: "1. हिन्दी (क्षितिज व कृतिका / CGBSE)",
      subject_hi: "कुल 14 पाठ · गद्य, पद्य एवं व्यावहारिक व्याकरण",
      boardBadge: "Class 9th",
      icon: Languages,
      accentColor: "border-amber-500 bg-amber-500 text-amber-600",
      bgLight: "bg-amber-50 text-amber-700 border-amber-200",
      badge: "14 Chapters",
      chapters: [
        "1. दो बैलों की कथा (प्रेमचंद)",
        "2. ल्हासा की ओर (राहुल सांकृत्यायन)",
        "3. उपभोक्तावाद की संस्कृति (श्यामाचरण दुबे)",
        "4. साँवले सपनों की याद (जाबिर हुसैन)",
        "5. प्रेमचंद के फटे जूते (हरिशंकर परसाई)",
        "6. मेरे बचपन के दिन (महादेवी वर्मा)",
        "7. साखियाँ एवं सबद (कबीर)",
        "8. वाख (ललद्यद) व सवैये (रसखान)",
        "9. कैदी और कोकिला (माखनलाल चतुर्वेदी)",
        "10. ग्राम श्री (सुमित्रानंदन पंत)",
        "11. मेघ आए (सर्वेश्वर दयाल सक्सेना)",
        "12. बच्चे काम पर जा रहे हैं (राजेश जोशी)",
        "13. कृतिका: इस जल प्रलय में, मेरे संग की औरतें, रीढ़ की हड्डी",
        "14. व्याकरण: उपसर्ग-प्रत्यय, समास, अर्थ की दृष्टि से वाक्य भेद, अलंकार",
      ],
    },
    {
      id: "c9-english",
      subject: "2. English (Beehive & Moments)",
      subject_hi: "Total 16 Chapters · Literature & Language",
      boardBadge: "Class 9th",
      icon: Languages,
      accentColor: "border-blue-500 bg-blue-500 text-blue-600",
      bgLight: "bg-blue-50 text-blue-700 border-blue-200",
      badge: "16 Chapters",
      chapters: [
        "1. The Fun They Had & The Road Not Taken",
        "2. The Sound of Music & Wind",
        "3. The Little Girl & Rain on the Roof",
        "4. A Truly Beautiful Mind & The Lake Isle of Innisfree",
        "5. The Snake and the Mirror & A Legend of the Northland",
        "6. My Childhood & No Men Are Foreign",
        "7. Reach for the Top & On Killing a Tree",
        "8. Kathmandu & A Slumber Did My Spirit Seal",
        "9. If I Were You",
        "10. Moments: The Lost Child, The Adventures of Toto",
        "11. Moments: Iswaran the Storyteller, In the Kingdom of Fools",
        "12. Moments: The Happy Prince, The Last Leaf, A House is Not a Home",
        "13. Tenses, Modals, Subject-Verb Concord, Determiners",
        "14. Reported Speech: Commands, Requests, Statements & Questions",
        "15. Descriptive Paragraph (Person / Event / Situation)",
        "16. Diary Entry & Story Writing based on Prompts",
      ],
    },
    {
      id: "c9-maths",
      subject: "3. गणित / Mathematics",
      subject_hi: "कुल 12 अध्याय · NCERT / CGBSE Class 9",
      boardBadge: "Class 9th",
      icon: Calculator,
      accentColor: "border-emerald-500 bg-emerald-500 text-emerald-600",
      bgLight: "bg-emerald-50 text-emerald-700 border-emerald-200",
      badge: "12 Chapters",
      chapters: [
        "1. Number Systems (संख्या पद्धति)",
        "2. Polynomials (बहुपद)",
        "3. Coordinate Geometry (निर्देशांक ज्यामिति)",
        "4. Linear Equations in Two Variables (दो चरों वाले रैखिक समीकरण)",
        "5. Introduction to Euclid's Geometry (यूक्लिड की ज्यामिति का परिचय)",
        "6. Lines and Angles (रेखाएँ और कोण)",
        "7. Triangles (त्रिभुज - सर्वांगसमता)",
        "8. Quadrilaterals (चतुर्भुज)",
        "9. Circles (वृत्त)",
        "10. Heron's Formula (हीरोन का सूत्र)",
        "11. Surface Areas and Volumes (पृष्ठीय क्षेत्रफल और आयतन)",
        "12. Statistics (सांख्यिकी)",
      ],
    },
    {
      id: "c9-science",
      subject: "4. विज्ञान / Science",
      subject_hi: "कुल 12 अध्याय · पदार्थ, कोशिका, बल एवं गति",
      boardBadge: "Class 9th",
      icon: FlaskConical,
      accentColor: "border-purple-500 bg-purple-500 text-purple-600",
      bgLight: "bg-purple-50 text-purple-700 border-purple-200",
      badge: "12 Chapters",
      chapters: [
        "1. Matter in Our Surroundings (हमारे आस-पास के पदार्थ)",
        "2. Is Matter Around Us Pure (क्या हमारे आस-पास के पदार्थ शुद्ध हैं)",
        "3. Atoms and Molecules (परमाणु एवं अणु)",
        "4. Structure of the Atom (परमाणु की संरचना)",
        "5. The Fundamental Unit of Life - Cell (जीवन की मौलिक इकाई - कोशिका)",
        "6. Tissues (ऊतक: पादप एवं जंतु ऊतक)",
        "7. Motion (गति: चाल, वेग, त्वरण एवं समीकरण)",
        "8. Force and Laws of Motion (बल तथा गति के नियम)",
        "9. Gravitation (गुरुत्वाकर्षण: भार, द्रव्यमान, आर्कमिडीज सिद्धांत)",
        "10. Work and Energy (कार्य तथा ऊर्जा: गतिज व स्थितिज ऊर्जा)",
        "11. Sound (ध्वनि: प्रतिध्वनि, श्रव्यता सीमा व सोनार)",
        "12. Improvement in Food Resources (खाद्य संसाधनों में सुधार)",
      ],
    },
    {
      id: "c9-social",
      subject: "5. सामाजिक विज्ञान / Social Science",
      subject_hi: "इतिहास (विश्व क्रांतियाँ), समकालीन भारत, राजनीति व अर्थशास्त्र",
      boardBadge: "Class 9th",
      icon: Landmark,
      accentColor: "border-rose-500 bg-rose-500 text-rose-600",
      bgLight: "bg-rose-50 text-rose-700 border-rose-200",
      badge: "Social Studies",
      chapters: [
        "1. The French Revolution & Russian Revolution",
        "2. Nazism and the Rise of Hitler & Forest Society and Colonialism",
        "3. India - Size and Location & Physical Features of India",
        "4. Drainage, Climate, Natural Vegetation and Wildlife & Population",
        "5. What is Democracy? Why Democracy? & Constitutional Design",
        "6. Electoral Politics, Working of Institutions & Democratic Rights",
        "7. The Story of Village Palampur & People as Resource",
        "8. Poverty as a Challenge & Food Security in India",
      ],
    },
    {
      id: "c9-aptitude",
      subject: "6. IT & Logical Reasoning",
      subject_hi: "Information Technology (Code 402) & Aptitude",
      boardBadge: "Class 9th",
      icon: Cpu,
      accentColor: "border-indigo-500 bg-indigo-500 text-indigo-600",
      bgLight: "bg-indigo-50 text-indigo-700 border-indigo-200",
      badge: "IT & Aptitude",
      chapters: [
        "1. Employability Skills: Communication & Self-Management",
        "2. Digital Documentation, Electronic Spreadsheet & Presentations",
        "3. Analytical Reasoning, Quantitative Aptitude & Series",
        "4. Critical Thinking, Data Interpretation & Cyber Safety",
      ],
    },
  ];

  /* =========================================================================
     CLASS 10TH DATA (SECONDARY BOARD WING)
  ========================================================================= */
  const class10Cards: SubjectTreeCard[] = [
    {
      id: "c10-hindi",
      subject: "1. हिन्दी (क्षितिज व कृतिका भाग-2 / CGBSE)",
      subject_hi: "कुल 14 पाठ · बोर्ड परीक्षा पाठ्यक्रम",
      boardBadge: "Board Wing",
      icon: Languages,
      accentColor: "border-amber-500 bg-amber-500 text-amber-600",
      bgLight: "bg-amber-50 text-amber-700 border-amber-200",
      badge: "14 Chapters",
      chapters: [
        "1. नेताजी का चश्मा (स्वयं प्रकाश)",
        "2. बालगोबिन भगत (रामवृक्ष बेनीपुरी)",
        "3. लखनवी अंदाज़ (यशपाल)",
        "4. एक कहानी यह भी (मन्नू भंडारी)",
        "5. नौबतखाने में इबादत (यतींद्र मिश्र)",
        "6. संस्कृति (भदंत आनंद कौसल्यायन)",
        "7. पद (सूरदास)",
        "8. राम-लक्ष्मण-परशुराम संवाद (तुलसीदास)",
        "9. आत्मकथ्य (जयशंकर प्रसाद)",
        "10. उत्साह और अट नहीं रही (सूर्यकांत त्रिपाठी निराला)",
        "11. यह दंतुरित मुस्कान एवं फसल (नागार्जुन)",
        "12. संगतकार (मंगलेश डबराल)",
        "13. कृतिका: माता का आँचल, साना-साना हाथ जोड़ि, मैं क्यों लिखता हूँ?",
        "14. व्यावहारिक व्याकरण: रचना के आधार पर वाक्य भेद, वाच्य, पद परिचय, रस",
      ],
    },
    {
      id: "c10-english",
      subject: "2. English (First Flight & Footprints)",
      subject_hi: "Total 14 Chapters · Board Examination Syllabus",
      boardBadge: "Board Wing",
      icon: Languages,
      accentColor: "border-blue-500 bg-blue-500 text-blue-600",
      bgLight: "bg-blue-50 text-blue-700 border-blue-200",
      badge: "14 Chapters",
      chapters: [
        "1. A Letter to God & Dust of Snow, Fire and Ice",
        "2. Nelson Mandela: Long Walk to Freedom & A Tiger in the Zoo",
        "3. Two Stories about Flying & How to Tell Wild Animals",
        "4. From the Diary of Anne Frank & Amanda!",
        "5. Glimpses of India (A Baker from Goa, Coorg, Tea from Assam)",
        "6. Mijbil the Otter & Fog",
        "7. Madam Rides the Bus & The Tale of Custard the Dragon",
        "8. The Sermon at Benares & For Anne Gregory",
        "9. The Proposal (Play by Anton Chekhov)",
        "10. Footprints: A Triumph of Surgery, The Thief's Story",
        "11. Footprints: The Midnight Visitor, A Question of Trust, Footprints without Feet",
        "12. Footprints: The Making of a Scientist, The Necklace, Bholi",
        "13. Grammar: Tenses, Modals, Subject-Verb Concord, Reported Speech",
        "14. Formal Letter (Letter to Editor / Complaint) & Analytical Paragraph",
      ],
    },
    {
      id: "c10-maths",
      subject: "3. गणित / Mathematics",
      subject_hi: "कुल 14 अध्याय · CGBSE एवं CBSE बोर्ड पाठ्यक्रम",
      boardBadge: "Board Wing",
      icon: Calculator,
      accentColor: "border-emerald-500 bg-emerald-500 text-emerald-600",
      bgLight: "bg-emerald-50 text-emerald-700 border-emerald-200",
      badge: "14 Chapters",
      chapters: [
        "1. Real Numbers (वास्तविक संख्याएँ)",
        "2. Polynomials (बहुपद)",
        "3. Pair of Linear Equations in Two Variables (दो चर वाले रैखिक समीकरण युग्म)",
        "4. Quadratic Equations (द्विघात समीकरण)",
        "5. Arithmetic Progressions (समानांतर श्रेढ़ी - AP)",
        "6. Triangles (त्रिभुज - थेल्स प्रमेय एवं समरूपता)",
        "7. Coordinate Geometry (निर्देशांक ज्यामिति: दूरी व विभाजन सूत्र)",
        "8. Introduction to Trigonometry (त्रिकोणमिति का परिचय एवं सर्वसमिकाएँ)",
        "9. Some Applications of Trigonometry (त्रिकोणमिति के अनुप्रयोग: ऊँचाई और दूरी)",
        "10. Circles (वृत्त - स्पर्श रेखाएँ)",
        "11. Areas Related to Circles (वृत्तों से संबंधित क्षेत्रफल)",
        "12. Surface Areas and Volumes (ठोसों का पृष्ठीय क्षेत्रफल एवं आयतन)",
        "13. Statistics (सांख्यिकी: माध्य, माध्यिका, बहुलक)",
        "14. Probability (प्रायिकता)",
      ],
    },
    {
      id: "c10-science",
      subject: "4. विज्ञान / Science",
      subject_hi: "कुल 13 अध्याय · रासायनिक अभिक्रियाएँ, जैव प्रक्रम, प्रकाश व विद्युत",
      boardBadge: "Board Wing",
      icon: FlaskConical,
      accentColor: "border-purple-500 bg-purple-500 text-purple-600",
      bgLight: "bg-purple-50 text-purple-700 border-purple-200",
      badge: "13 Chapters",
      chapters: [
        "1. Chemical Reactions and Equations (रासायनिक अभिक्रियाएँ एवं समीकरण)",
        "2. Acids, Bases and Salts (अम्ल, क्षारक एवं लवण)",
        "3. Metals and Non-metals (धातु एवं अधातु)",
        "4. Carbon and its Compounds (कार्बन एवं उसके यौगिक)",
        "5. Life Processes (जैव प्रक्रम: पोषण, श्वसन, वहन, उत्सर्जन)",
        "6. Control and Coordination (नियंत्रण एवं समन्वय: तंत्रिका तंत्र व हार्मोन)",
        "7. How do Organisms Reproduce? (जीव जनन कैसे करते हैं?)",
        "8. Heredity (आनुवंशिकता एवं मेंडल के नियम)",
        "9. Light - Reflection and Refraction (प्रकाश: परावर्तन तथा अपवर्तन, लेंस व दर्पण सूत्र)",
        "10. The Human Eye and the Colourful World (मानव नेत्र तथा रंगबिरंगा संसार)",
        "11. Electricity (विद्युत: ओम का नियम, प्रतिरोध, जूल का तापन नियम)",
        "12. Magnetic Effects of Electric Current (विद्युत धारा के चुंबकीय प्रभाव)",
        "13. Our Environment (हमारा पर्यावरण: पारितंत्र, खाद्य श्रृंखला व ओजोन परत)",
      ],
    },
    {
      id: "c10-social",
      subject: "5. सामाजिक विज्ञान / Social Science",
      subject_hi: "इतिहास (भारत में राष्ट्रवाद), भूगोल (संसाधन), राजनीति व अर्थशास्त्र",
      boardBadge: "Board Wing",
      icon: Landmark,
      accentColor: "border-rose-500 bg-rose-500 text-rose-600",
      bgLight: "bg-rose-50 text-rose-700 border-rose-200",
      badge: "Board Wing",
      chapters: [
        "1. The Rise of Nationalism in Europe & Nationalism in India",
        "2. The Making of a Global World & The Age of Industrialisation",
        "3. Print Culture and the Modern World",
        "4. Resources and Development, Forest and Wildlife, Water Resources",
        "5. Agriculture, Minerals and Energy Resources, Manufacturing Industries",
        "6. Lifelines of National Economy",
        "7. Power Sharing, Federalism, Gender, Religion and Caste",
        "8. Political Parties & Outcomes of Democracy",
        "9. Development, Sectors of the Indian Economy, Money and Credit",
        "10. Globalisation and the Indian Economy & Consumer Rights",
      ],
    },
    {
      id: "c10-aptitude",
      subject: "6. Computer Applications & Reasoning",
      subject_hi: "Information Technology (Code 402) & Board Aptitude",
      boardBadge: "Board Wing",
      icon: Cpu,
      accentColor: "border-indigo-500 bg-indigo-500 text-indigo-600",
      bgLight: "bg-indigo-50 text-indigo-700 border-indigo-200",
      badge: "IT & Aptitude",
      chapters: [
        "1. Digital Documentation (Advanced Styles, Images & TOC)",
        "2. Electronic Spreadsheet (Advanced Scenarios, Goal Seek & Macros)",
        "3. Database Management System (DBMS, SQL Queries & Tables)",
        "4. Web Applications and Cyber Security (Network Safety & Workplace Safety)",
        "5. Analytical Aptitude: Logical Reasoning, Data Sufficiency, Series",
      ],
    },
  ];

  /* =========================================================================
     CLASS 11TH & 12TH DATA: SENIOR SECONDARY (CORE + 5 STREAMS)
  ========================================================================= */
  const seniorCommonCards: SubjectTreeCard[] = [
    {
      id: "sr-hindi",
      subject: "Part A (Compulsory): हिन्दी भाषा एवं व्याकरण",
      subject_hi: "गद्य, पद्य, व्यावहारिक व्याकरण एवं अभिव्यक्ति और माध्यम",
      boardBadge: "All Streams",
      icon: Languages,
      accentColor: "border-amber-500 bg-amber-500 text-amber-600",
      bgLight: "bg-amber-50 text-amber-700 border-amber-200",
      badge: "अनिवार्य कोर",
      branches: [
        {
          title: "साहित्य एवं पठन बोध (Reading Comprehension)",
          subtopics: "अपठित गद्यांश, अपठित काव्यांश, साहित्यिक भाव-सौंदर्य एवं भाषा-शिल्प विश्लेषण।",
        },
        {
          title: "व्यावहारिक व्याकरण एवं अभिव्यक्ति (Grammar & Media)",
          subtopics: "संधि, समास, वाक्य शुद्धि, मुहावरे, जनसंचार माध्यम, समाचार लेखन, आलेख एवं फीचर।",
        },
      ],
    },
    {
      id: "sr-english",
      subject: "Part A (Compulsory): General English Core",
      subject_hi: "Reading Comprehension, Advanced Writing Skills & Grammar",
      boardBadge: "All Streams",
      icon: Languages,
      accentColor: "border-blue-500 bg-blue-500 text-blue-600",
      bgLight: "bg-blue-50 text-blue-700 border-blue-200",
      badge: "Compulsory Core",
      branches: [
        {
          title: "Reading Skills & Critical Analysis",
          subtopics: "Unseen Passages (Factual, Descriptive or Literary) with multiple-choice comprehension questions.",
        },
        {
          title: "Creative Writing Skills & Applied Grammar",
          subtopics: "Notice, Formal/Informal Invitations, Letters to Editor, Job Application, Report Writing & Tenses.",
        },
      ],
    },
    {
      id: "sr-aptitude",
      subject: "Part A (Compulsory): Aptitude, Reasoning & General Awareness",
      subject_hi: "तार्किक अभिक्षमता, संख्यात्मक योग्यता एवं सामान्य ज्ञान",
      boardBadge: "All Streams",
      icon: Cpu,
      accentColor: "border-purple-500 bg-purple-500 text-purple-600",
      bgLight: "bg-purple-50 text-purple-700 border-purple-200",
      badge: "Compulsory Core",
      branches: [
        {
          title: "Quantitative Aptitude & Logical Reasoning",
          subtopics: "Arithmetic Progressions, Percentage, Ratio & Proportion, Series Completion, Blood Relations, Coding.",
        },
        {
          title: "General Awareness & Chhattisgarh State Knowledge",
          subtopics: "Current Affairs, Indian Constitution Basics, General Science, History and Geography of Chhattisgarh.",
        },
      ],
    },
  ];

  const seniorStreamCards: SubjectTreeCard[] = [
    {
      id: "sr-stream-pcm",
      subject: "Stream 1: Science (PCM / गणित संकाय)",
      subject_hi: "भौतिक विज्ञान, रसायन विज्ञान एवं गणित",
      boardBadge: "Stream Choice",
      icon: Calculator,
      accentColor: "border-blue-600 bg-blue-600 text-blue-700",
      bgLight: "bg-blue-50 text-blue-800 border-blue-200",
      badge: "Engineering / Math",
      branches: [
        {
          title: "Physics (भौतिक विज्ञान)",
          subtopics: "Kinematics, Laws of Motion, Work-Energy, Thermodynamics, Optics, Electromagnetism, Modern Physics.",
        },
        {
          title: "Chemistry (रसायन विज्ञान)",
          subtopics: "Atomic Structure, Chemical Bonding, States of Matter, Thermodynamics, Equilibrium, Organic & Inorganic.",
        },
        {
          title: "Mathematics (गणित)",
          subtopics: "Sets & Relations, Trigonometric Functions, Calculus (Limits, Derivatives, Integrals), Vectors & 3D Geometry.",
        },
      ],
    },
    {
      id: "sr-stream-pcb",
      subject: "Stream 2: Science (PCB / जीव विज्ञान संकाय)",
      subject_hi: "भौतिक विज्ञान, रसायन विज्ञान एवं जीव विज्ञान",
      boardBadge: "Stream Choice",
      icon: FlaskConical,
      accentColor: "border-emerald-600 bg-emerald-600 text-emerald-700",
      bgLight: "bg-emerald-50 text-emerald-800 border-emerald-200",
      badge: "Medical / Bio",
      branches: [
        {
          title: "Physics (भौतिक विज्ञान)",
          subtopics: "Mechanics, Properties of Bulk Matter, Wave Optics, Electrostatics, Current Electricity, Nuclear Physics.",
        },
        {
          title: "Chemistry (रसायन विज्ञान)",
          subtopics: "Solutions, Electrochemistry, Chemical Kinetics, Coordination Compounds, Biomolecules & Polymers.",
        },
        {
          title: "Biology (जीव विज्ञान: Botany & Zoology)",
          subtopics: "Diversity in Living World, Cell Biology, Human Physiology, Genetics & Evolution, Biotechnology, Ecology.",
        },
      ],
    },
    {
      id: "sr-stream-agri",
      subject: "Stream 3: Agriculture (कृषि संकाय - CGBSE Special)",
      subject_hi: "फसल उत्पादन, उद्यानशास्त्र, पशुपालन एवं कृषि विज्ञान",
      boardBadge: "CG Board Focus",
      icon: Sprout,
      accentColor: "border-green-600 bg-green-600 text-green-700",
      bgLight: "bg-green-50 text-green-800 border-green-200",
      badge: "Agriculture",
      branches: [
        {
          title: "Crop Production & Horticulture (फसल उत्पादन एवं उद्यानशास्त्र)",
          subtopics: "प्रमुख फसलों की खेती, मृदा प्रबंधन, सिंचाई विधियाँ, कीट एवं रोग नियंत्रण, फल एवं सब्जी उत्पादन।",
        },
        {
          title: "Animal Husbandry & Poultry Farming (पशुपालन एवं कुक्कुट पालन)",
          subtopics: "दुधारू पशुओं की नस्लें, आहार एवं पोषण, दुग्ध व्यवसाय, रोग नियंत्रण, कुक्कुट पालन के आधुनिक तरीके।",
        },
        {
          title: "Elements of Science for Agriculture (कृषि उपयोगी विज्ञान एवं गणित)",
          subtopics: "कृषि भौतिकी, कृषि रसायन, कृषि वनस्पति विज्ञान एवं कृषि गणित के मूल सिद्धांत।",
        },
      ],
    },
    {
      id: "sr-stream-comm",
      subject: "Stream 4: Commerce (वाणिज्य संकाय)",
      subject_hi: "लेखाशास्त्र, व्यावसायिक अध्ययन एवं अर्थशास्त्र",
      boardBadge: "Stream Choice",
      icon: TrendingUp,
      accentColor: "border-violet-600 bg-violet-600 text-violet-700",
      bgLight: "bg-violet-50 text-violet-800 border-violet-200",
      badge: "Commerce",
      branches: [
        {
          title: "Accountancy (लेखाशास्त्र)",
          subtopics: "Accounting Principles, Journal, Ledger, Trial Balance, Depreciation, Partnership Accounts, Company Accounts.",
        },
        {
          title: "Business Studies (व्यावसायिक अध्ययन)",
          subtopics: "Nature & Purpose of Business, Principles of Management, Business Finance, Marketing Management & Consumer Rights.",
        },
        {
          title: "Economics (अर्थशास्त्र)",
          subtopics: "Micro & Macro Economics, National Income, Money & Banking, Indian Economic Development, Demand-Supply Theories.",
        },
      ],
    },
    {
      id: "sr-stream-arts",
      subject: "Stream 5: Arts / Humanities (कला एवं मानविकी संकाय)",
      subject_hi: "इतिहास, राजनीति विज्ञान, भूगोल एवं समाजशास्त्र",
      boardBadge: "Stream Choice",
      icon: Landmark,
      accentColor: "border-rose-600 bg-rose-600 text-rose-700",
      bgLight: "bg-rose-50 text-rose-800 border-rose-200",
      badge: "Humanities",
      branches: [
        {
          title: "History (इतिहास)",
          subtopics: "Themes in Indian & World History, Early Civilisations, Medieval Empires, Freedom Struggle & Modern Constitution.",
        },
        {
          title: "Political Science (राजनीति विज्ञान)",
          subtopics: "Indian Constitution at Work, Political Theory, Democratic Governance, Contemporary World Politics & Globalisation.",
        },
        {
          title: "Geography & Society (भूगोल एवं समाज)",
          subtopics: "Fundamentals of Physical Geography, India: People & Economy, Resources, Migration, Social Structure of India.",
        },
      ],
    },
  ];

  /* =========================================================================
     DYNAMIC COMPUTED DATA BASED ON SELECTED CLASS & BOARD
  ========================================================================= */
  const activeClassCards = useMemo(() => {
    switch (selectedClass) {
      case "5":
        if (selectedBoard === "cgboard") return class5CgCards;
        if (selectedBoard === "cbse") return class5CbseCards;
        // For 'all' board, show all subjects or unified view
        return class5CgCards;

      case "6":
        return class6Cards;

      case "7":
        return class7Cards;

      case "8":
        return class8Cards;

      case "9":
        return class9Cards;

      case "10":
        return class10Cards;

      case "11":
      case "12":
        // For senior classes, we return the common compulsory + streams
        return [...seniorCommonCards, ...seniorStreamCards];

      default:
        return class5CgCards;
    }
  }, [selectedClass, selectedBoard]);

  // Dynamic available subjects for filter pills
  const availableSubjects = useMemo(() => {
    if (selectedClass === "11" || selectedClass === "12") {
      return [
        { id: "all", label: "All Subjects & Streams", count: `${seniorCommonCards.length + seniorStreamCards.length}` },
        { id: "common", label: "Part A: Common Compulsory", count: `${seniorCommonCards.length} Subjects` },
        ...seniorStreamCards.map((c) => ({
          id: c.id,
          label: c.subject.split(":")[1]?.trim() || c.subject,
          count: "Stream",
        })),
      ];
    }

    return [
      { id: "all", label: "All Subjects", count: `${activeClassCards.length}` },
      ...activeClassCards.map((c) => ({
        id: c.id,
        label: c.subject.replace(/^[0-9]+.s*/, "").split("(")[0].trim(),
        count: c.chapters ? `${c.chapters.length} पाठ` : c.branches ? `${c.branches.length} Units` : "",
      })),
    ];
  }, [selectedClass, activeClassCards]);

  const handleExpandAll = (expand: boolean) => {
    setOpenItems((prev) => {
      const next = { ...prev };
      activeClassCards.forEach((card) => {
        next[card.id] = expand;
      });
      return next;
    });
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const cardMatchesQuery = (card: SubjectTreeCard): boolean => {
    if (!normalizedQuery) return true;
    if (card.subject.toLowerCase().includes(normalizedQuery)) return true;
    if (card.subject_hi.toLowerCase().includes(normalizedQuery)) return true;
    if (card.badge && card.badge.toLowerCase().includes(normalizedQuery)) return true;
    if (card.note && card.note.toLowerCase().includes(normalizedQuery)) return true;
    if (card.chapters && card.chapters.some((ch) => ch.toLowerCase().includes(normalizedQuery))) return true;
    if (
      card.branches &&
      card.branches.some(
        (b) =>
          b.title.toLowerCase().includes(normalizedQuery) ||
          b.subtopics.toLowerCase().includes(normalizedQuery)
      )
    )
      return true;
    return false;
  };

  // Filtered Cards to display
  const displayedCards = useMemo(() => {
    return activeClassCards.filter((card) => {
      if (selectedSubject !== "all") {
        if (selectedSubject === "common") {
          if (!seniorCommonCards.some((sc) => sc.id === card.id)) return false;
        } else if (card.id !== selectedSubject) {
          return false;
        }
      }
      return cardMatchesQuery(card);
    });
  }, [activeClassCards, selectedSubject, searchQuery]);

  const currentClassLabel = classOptions.find((c) => c.key === selectedClass)?.label || "Class 5th";
  const currentBoardLabel = boardOptions.find((b) => b.key === selectedBoard)?.label || "All Boards";

  // Card Renderer
  const renderCard = (card: SubjectTreeCard, categoryBadge?: string) => {
    const Icon = card.icon;
    const isExplicitlyOpen = openItems[card.id] ?? false;
    const isOpen =
      isExplicitlyOpen ||
      normalizedQuery !== "" ||
      (selectedSubject !== "all" && selectedSubject === card.id);

    return (
      <div
        key={card.id}
        className={`rounded-xl border bg-white transition-colors overflow-hidden ${
          isOpen ? "border-slate-300 shadow-sm" : "border-slate-200/90 hover:border-slate-300"
        }`}
      >
        <button
          type="button"
          onClick={() => toggleItem(card.id)}
          className="w-full text-left p-4 sm:p-4.5 flex items-center justify-between gap-3 focus:outline-none transition-colors hover:bg-slate-50/70"
          aria-expanded={isOpen}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 border border-slate-200/60">
              <Icon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h4 className="text-sm font-semibold text-navy-950 truncate">
                  {card.subject}
                </h4>
                {categoryBadge && (
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200/60">
                    {categoryBadge}
                  </span>
                )}
                {card.boardBadge && (
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200/60">
                    {card.boardBadge}
                  </span>
                )}
                {card.badge && (
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200/60">
                    {card.badge}
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs text-slate-500 truncate">
                {card.subject_hi}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-medium text-slate-400 hidden sm:inline tabular-nums">
              {card.chapters
                ? `${card.chapters.length} Chapters`
                : card.branches
                ? `${card.branches.length} Units`
                : ""}
            </span>
            <div
              className={`flex h-7 w-7 items-center justify-center rounded-md bg-slate-100 text-slate-500 motion-safe:transition-transform duration-200 ${
                isOpen ? "rotate-180 bg-slate-200/80 text-navy-950" : ""
              }`}
            >
              <ChevronDown className="h-4 w-4" />
            </div>
          </div>
        </button>

        {isOpen && (
          <div className="px-4 pb-4 pt-2 border-t border-slate-100 bg-slate-50/30">
            {card.note && (
              <p className="mb-3 text-[11px] text-slate-600 bg-slate-100 p-2.5 rounded-lg border border-slate-200/60 leading-relaxed">
                {card.note}
              </p>
            )}

            {card.chapters && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                {card.chapters
                  .filter((ch) => !normalizedQuery || ch.toLowerCase().includes(normalizedQuery))
                  .map((ch, cIdx) => {
                    const cleanName = ch.replace(/^[0-9]+.s*/, "");
                    return (
                      <div
                        key={cIdx}
                        className="flex items-start gap-2.5 rounded-lg p-2 hover:bg-slate-100/70 transition-colors"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-slate-100 font-mono text-[10px] font-medium text-slate-500 tabular-nums">
                          {(cIdx + 1).toString().padStart(2, "0")}
                        </span>
                        <span className="text-xs text-slate-700 leading-snug font-normal">
                          {cleanName}
                        </span>
                      </div>
                    );
                  })}
              </div>
            )}

            {card.branches && (
              <div className="space-y-3 pt-1">
                {card.branches
                  .filter(
                    (b) =>
                      !normalizedQuery ||
                      b.title.toLowerCase().includes(normalizedQuery) ||
                      b.subtopics.toLowerCase().includes(normalizedQuery)
                  )
                  .map((branch, bIdx) => (
                    <div
                      key={bIdx}
                      className="relative pl-3.5 border-l-2 border-slate-200 hover:border-slate-400 transition-colors py-0.5"
                    >
                      <div className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-slate-400 ring-2 ring-white" />
                      <p className="text-xs font-semibold text-navy-950">
                        {branch.title}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600">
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
  };

  return (
    <section
      id="syllabus"
      className={`${
        standalone ? "py-10 sm:py-14 bg-slate-50 min-h-dvh" : "bg-white py-16 sm:py-24 border-t border-slate-200"
      }`}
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
            <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 mb-2">
              <BookOpen className="h-3.5 w-3.5 text-navy-950" />
              <span>Chhattisgarh Board (SCERT) &amp; CBSE Curriculum</span>
            </div>
            {standalone ? (
              <h1 className="text-2xl font-bold tracking-tight text-navy-950 sm:text-4xl">
                VI-AET 2027: Examination Syllabus
              </h1>
            ) : (
              <h2 className="text-2xl font-bold tracking-tight text-navy-950 sm:text-3xl">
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
        </div>

        {/* =========================================================================
            CHOOSE CONTROL CENTER (Class, Syllabus / Board, Subject)
        ========================================================================= */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-5">
          {/* 1. CHOOSE CLASS */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="class-select" className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4 text-navy-950" />
                <span>1. Choose Class / कक्षा चुनें:</span>
              </label>
              <span className="text-xs text-slate-500 font-medium">
                {classOptions.find((c) => c.key === selectedClass)?.stage}
              </span>
            </div>

            {/* Desktop / Tablet: 8-button segmented strip */}
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 sm:gap-2">
              {classOptions.map((c) => {
                const isActive = selectedClass === c.key;
                return (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => handleClassChange(c.key)}
                    className={`flex flex-col items-center justify-center rounded-xl p-2.5 text-center transition-colors ${
                      isActive
                        ? "bg-navy-950 text-white shadow-sm ring-1 ring-navy-950"
                        : "bg-slate-50 text-slate-700 border border-slate-200/90 hover:bg-slate-100 hover:border-slate-300"
                    }`}
                  >
                    <span className="text-xs sm:text-sm font-bold">{c.label}</span>
                    <span
                      className={`mt-0.5 text-[10px] font-normal ${
                        isActive ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {c.shortBadge}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. CHOOSE SYLLABUS / BOARD */}
          <div className="pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="board-select" className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                <BookOpen className="h-4 w-4 text-blue-700" />
                <span>2. Choose Syllabus &amp; Board / बोर्ड एवं पाठ्यक्रम चुनें:</span>
              </label>
              <span className="text-xs text-slate-500 font-medium">
                {selectedBoard === "all"
                  ? "Bilingual Unified"
                  : selectedBoard === "cgboard"
                  ? "CGBSE / SCERT"
                  : "CBSE / NCERT"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {boardOptions.map((b) => {
                const isActive = selectedBoard === b.key;
                return (
                  <button
                    key={b.key}
                    type="button"
                    onClick={() => handleBoardChange(b.key)}
                    className={`flex items-start gap-3 rounded-xl p-3 text-left transition-colors border ${
                      isActive
                        ? "border-navy-950 bg-slate-900 text-white shadow-sm"
                        : "border-slate-200/90 bg-slate-50/60 text-slate-700 hover:bg-slate-100 hover:border-slate-300"
                    }`}
                  >
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                        isActive ? "bg-white/10 text-white" : "bg-white text-slate-600 border border-slate-200"
                      }`}
                    >
                      {b.key === "all" ? "ALL" : b.key === "cgboard" ? "CG" : "CBSE"}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold">{b.label}</span>
                        <span
                          className={`text-[9px] px-1.5 py-0.5 rounded ${
                            isActive ? "bg-white/20 text-slate-200" : "bg-slate-200 text-slate-600"
                          }`}
                        >
                          {b.badge}
                        </span>
                      </div>
                      <p
                        className={`mt-0.5 text-[11px] truncate ${
                          isActive ? "text-slate-300" : "text-slate-500"
                        }`}
                      >
                        {b.sublabel}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. SEARCH & DYNAMIC SUBJECT CHOOSE BAR */}
          <div className="pt-2 border-t border-slate-100 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* Quick Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search chapters, topics, or books..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-8 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-navy-950 focus:outline-none focus:ring-1 focus:ring-navy-950/20"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                    aria-label="Clear search"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto no-print">
                {standalone ? (
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors"
                  >
                    <Printer className="h-3.5 w-3.5 text-slate-500" />
                    <span>Print / PDF</span>
                  </button>
                ) : (
                  <Link
                    href="/syllabus"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors"
                  >
                    <span>Full Page View</span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => handleExpandAll(true)}
                  className="rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors"
                >
                  Expand All
                </button>
                <button
                  type="button"
                  onClick={() => handleExpandAll(false)}
                  className="rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors"
                >
                  Collapse All
                </button>
              </div>
            </div>

            {/* Dynamic Subject Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 shrink-0 mr-1">
                <Filter className="h-3 w-3" />
                <span>3. Choose Subject / विषय:</span>
              </span>

              {availableSubjects.map((s) => {
                const isSelected = selectedSubject === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setSelectedSubject(s.id);
                      if (s.id !== "all" && s.id !== "common") {
                        setOpenItems((prev) => ({ ...prev, [s.id]: true }));
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs whitespace-nowrap transition-colors shrink-0 ${
                      isSelected
                        ? "bg-navy-900 text-white font-medium shadow-sm"
                        : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300"
                    }`}
                  >
                    <span>{s.label}</span>
                    {s.count && (
                      <span
                        className={`text-[10px] tabular-nums ${
                          isSelected ? "text-slate-300" : "text-slate-400"
                        }`}
                      >
                        ({s.count})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4. Active Selection Summary Pill */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-100 px-4 py-2.5 text-xs text-slate-600 border border-slate-200/80">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-navy-950">Viewing Syllabus:</span>
            <span className="rounded bg-white px-2 py-0.5 font-bold text-navy-950 border border-slate-200">
              {currentClassLabel}
            </span>
            <span className="h-3.5 w-px bg-slate-300" aria-hidden="true" />
            <span className="rounded bg-white px-2 py-0.5 font-semibold text-slate-700 border border-slate-200">
              {currentBoardLabel}
            </span>
            {selectedSubject !== "all" && (
              <>
                <span className="h-3.5 w-px bg-slate-300" aria-hidden="true" />
                <span className="rounded bg-blue-50 px-2 py-0.5 font-medium text-blue-700 border border-blue-200">
                  {availableSubjects.find((s) => s.id === selectedSubject)?.label}
                </span>
              </>
            )}
            {normalizedQuery && (
              <>
                <span className="h-3.5 w-px bg-slate-300" aria-hidden="true" />
                <span className="text-slate-600">Matching "{searchQuery}"</span>
              </>
            )}
            <span className="text-slate-500 font-medium">({displayedCards.length} Sections)</span>
          </div>

          {(selectedSubject !== "all" || normalizedQuery !== "" || selectedBoard !== "all") && (
            <button
              type="button"
              onClick={() => {
                setSelectedSubject("all");
                setSelectedBoard("all");
                setSearchQuery("");
              }}
              className="text-xs font-semibold text-blue-700 hover:underline"
            >
              Reset All Filters
            </button>
          )}
        </div>

        {/* 5. Subject Cards Grid */}
        <div className="mt-6 space-y-4">
          {displayedCards.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center space-y-3">
              <p className="text-sm font-semibold text-slate-800">
                No chapters or subjects matched "{searchQuery}"
              </p>
              <p className="text-xs text-slate-500">
                Try searching a different keyword or reset the filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedSubject("all");
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-navy-950 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-navy-800 whitespace-nowrap"
              >
                Reset Search
              </button>
            </div>
          ) : selectedClass === "11" || selectedClass === "12" ? (
            <div className="space-y-6">
              {/* Part A: Compulsory */}
              {displayedCards.some((c) => seniorCommonCards.some((sc) => sc.id === c.id)) && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Layers className="h-4 w-4 text-blue-700" />
                    <h3 className="text-sm font-bold text-navy-950">
                      Part A: Common Compulsory Section (सभी संकायों / Streams के लिए अनिवार्य)
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {displayedCards
                      .filter((c) => seniorCommonCards.some((sc) => sc.id === c.id))
                      .map((card) => renderCard(card, "Compulsory"))}
                  </div>
                </div>
              )}

              {/* Part B: Streams */}
              {displayedCards.some((c) => seniorStreamCards.some((st) => st.id === c.id)) && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen className="h-4 w-4 text-amber-700" />
                    <h3 className="text-sm font-bold text-navy-950">
                      Part B: Core Stream Section (Choose Any One Stream / कोई एक संकाय चुनें)
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {displayedCards
                      .filter((c) => seniorStreamCards.some((st) => st.id === c.id))
                      .map((card) => renderCard(card, "Stream"))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {displayedCards.map((card) => renderCard(card))}
            </div>
          )}
        </div>

        {/* 6. Dedicated Page Bottom Action (Unslop Calm Card) */}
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
