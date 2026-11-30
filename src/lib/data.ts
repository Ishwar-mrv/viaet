import fs from "fs";
import path from "path";

export interface School {
  id: string; // Internal UUID
  school_code?: string; // e.g. VIAET101 (issued after approval)
  school_name: string;
  address_street: string;
  city: string;
  state: string;
  pincode: string;
  school_type: string; // CGBOARD, CBSE
  requested_mode: "Online" | "Offline";
  approved_mode?: "Online" | "Offline";
  principal_name: string;
  coordinator_name: string;
  designation: string;
  coordinator_mobile: string; // Used as account password
  coordinator_email: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  created_at: string;
}

export interface Student {
  id: string;
  school_id: string; // Links to School.id
  school_name: string;
  school_code: string;
  student_name: string;
  father_name: string;
  class_grade: string; // "5" to "12"
  stream?: string; // Only for 11 & 12: Science PCM, Science PCB, Agriculture, Commerce, Arts
  date_of_birth: string; // YYYY-MM-DD
  roll_number?: string; // Short 6-digit numeric: e.g. 270001
  status: "PENDING_VERIFICATION" | "VERIFIED" | "REJECTED"; // PENDING_VERIFICATION for self-registered students
  created_at: string;
}

export interface ExamQuestion {
  id: number;
  question_hi: string;
  question_en: string;
  options: {
    key: "A" | "B" | "C" | "D";
    text_hi: string;
    text_en: string;
  }[];
  correct_answer: "A" | "B" | "C" | "D";
  class_group: "5-8" | "9-10" | "11-12";
  subject: string;
}

export interface StudentResult {
  roll_number: string;
  student_name: string;
  father_name: string;
  school_name: string;
  class_grade: string;
  stream?: string;
  marks_obtained: number;
  total_marks: number;
  percentile: number;
  school_rank: number;
  district_rank: number;
  state_rank: number;
  grade: "A+" | "A" | "B+" | "B" | "C";
  award?: string; // "Gold Medal & Trophy", "Merit Certificate"
  published: boolean;
}

// Sample Initial Seed Data
const initialSchools: School[] = [
  {
    id: "sch-01",
    school_code: "VIAET101",
    school_name: "DAV Public Inter College",
    address_street: "Civil Lines, Near Subhash Chowk",
    city: "Raipur",
    state: "Chhattisgarh",
    pincode: "492001",
    school_type: "CBSE",
    requested_mode: "Offline",
    approved_mode: "Offline",
    principal_name: "Dr. R. K. Sharma",
    coordinator_name: "Prof. S. N. Verma",
    designation: "Senior Science Teacher",
    coordinator_mobile: "9876543210",
    coordinator_email: "dav.intercollege@gmail.com",
    status: "APPROVED",
    created_at: new Date(Date.now() - 3600000 * 24).toISOString(),
  },
  {
    id: "sch-02",
    school_code: "VIAET102",
    school_name: "Saraswati Vidya Mandir Senior Secondary",
    address_street: "Station Road",
    city: "Bilaspur",
    state: "Chhattisgarh",
    pincode: "495001",
    school_type: "CGBOARD",
    requested_mode: "Online",
    approved_mode: "Online",
    principal_name: "Sri M. P. Tiwari",
    coordinator_name: "Ajay Kumar Singh",
    designation: "Computer Faculty",
    coordinator_mobile: "9812345678",
    coordinator_email: "svm.varanasi@gmail.com",
    status: "APPROVED",
    created_at: new Date(Date.now() - 3600000 * 12).toISOString(),
  },
];

const initialStudents: Student[] = [
  {
    id: "std-01",
    school_id: "sch-01",
    school_name: "DAV Public Inter College",
    school_code: "VIAET101",
    student_name: "Aarav Sharma",
    father_name: "Ramesh Sharma",
    class_grade: "10",
    date_of_birth: "2011-05-15",
    roll_number: "270001",
    status: "VERIFIED",
    created_at: new Date(Date.now() - 3600000 * 10).toISOString(),
  },
  {
    id: "std-02",
    school_id: "sch-01",
    school_name: "DAV Public Inter College",
    school_code: "VIAET101",
    student_name: "Priya Verma",
    father_name: "Suresh Verma",
    class_grade: "12",
    stream: "Agriculture (कृषि विज्ञान)",
    date_of_birth: "2009-08-20",
    roll_number: "270002",
    status: "VERIFIED",
    created_at: new Date(Date.now() - 3600000 * 8).toISOString(),
  },
  {
    id: "std-03",
    school_id: "sch-02",
    school_name: "Saraswati Vidya Mandir Senior Secondary",
    school_code: "VIAET102",
    student_name: "Aditya Singh",
    father_name: "Vinod Singh",
    class_grade: "11",
    stream: "Science (PCM - Maths)",
    date_of_birth: "2010-02-10",
    roll_number: "270003",
    status: "VERIFIED",
    created_at: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
];

const initialResults: StudentResult[] = [
  {
    roll_number: "270001",
    student_name: "Aarav Sharma",
    father_name: "Ramesh Sharma",
    school_name: "DAV Public Inter College",
    class_grade: "10",
    marks_obtained: 47,
    total_marks: 50,
    percentile: 98.5,
    school_rank: 1,
    district_rank: 2,
    state_rank: 7,
    grade: "A+",
    award: "State Gold Medal & Certificate of Academic Distinction",
    published: true,
  },
  {
    roll_number: "270002",
    student_name: "Priya Verma",
    father_name: "Suresh Verma",
    school_name: "DAV Public Inter College",
    class_grade: "12",
    stream: "Agriculture (कृषि विज्ञान)",
    marks_obtained: 45,
    total_marks: 50,
    percentile: 95.2,
    school_rank: 1,
    district_rank: 4,
    state_rank: 12,
    grade: "A+",
    award: "Agricultural Science Excellence Trophy & Merit Certificate",
    published: true,
  },
  {
    roll_number: "270003",
    student_name: "Aditya Singh",
    father_name: "Vinod Singh",
    school_name: "Saraswati Vidya Mandir Senior Secondary",
    class_grade: "11",
    stream: "Science (PCM - Maths)",
    marks_obtained: 43,
    total_marks: 50,
    percentile: 91.8,
    school_rank: 1,
    district_rank: 9,
    state_rank: 24,
    grade: "A",
    award: "Certificate of Merit & Silver Medal",
    published: true,
  },
];

// Persistent File Storage in `.data/store.json`
const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "store.json");

interface DataStore {
  schools: School[];
  students: Student[];
  results: StudentResult[];
  nextSchoolNum: number;
  nextRollNum: number;
}

function getStore(): DataStore {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(DATA_FILE)) {
    const initial: DataStore = {
      schools: initialSchools,
      students: initialStudents,
      results: initialResults,
      nextSchoolNum: 103,
      nextRollNum: 270004,
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }

  try {
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    return JSON.parse(raw);
  } catch (err) {
    return {
      schools: initialSchools,
      students: initialStudents,
      results: initialResults,
      nextSchoolNum: 103,
      nextRollNum: 270004,
    };
  }
}

function saveStore(store: DataStore) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), "utf8");
}

/* =========================================================================
   PUBLIC DATABASE HELPERS
   ========================================================================= */

// 1. Schools
export function getAllSchools(): School[] {
  return getStore().schools;
}

export function getApprovedSchools(): School[] {
  return getStore().schools.filter((s) => s.status === "APPROVED");
}

export function registerSchool(data: Omit<School, "id" | "status" | "created_at">): School {
  const store = getStore();
  const newSchool: School = {
    ...data,
    id: `sch-${Date.now()}`,
    status: "PENDING",
    created_at: new Date().toISOString(),
  };
  store.schools.push(newSchool);
  saveStore(store);
  return newSchool;
}

export function approveSchool(schoolId: string, approvedMode: "Online" | "Offline"): School | null {
  const store = getStore();
  const school = store.schools.find((s) => s.id === schoolId);
  if (!school) return null;

  if (!school.school_code) {
    school.school_code = `VIAET${store.nextSchoolNum}`;
    store.nextSchoolNum += 1;
  }
  school.status = "APPROVED";
  school.approved_mode = approvedMode;

  saveStore(store);
  return school;
}

export function findSchoolForLogin(schoolCode: string, mobileNumber: string): School | null {
  const store = getStore();
  const cleanCode = schoolCode.trim().toUpperCase();
  const cleanMobile = mobileNumber.trim();

  return (
    store.schools.find(
      (s) =>
        s.status === "APPROVED" &&
        s.school_code?.toUpperCase() === cleanCode &&
        s.coordinator_mobile.trim() === cleanMobile
    ) || null
  );
}

// 2. Students
export function getAllStudents(): Student[] {
  return getStore().students;
}

export function getStudentsBySchool(schoolId: string): Student[] {
  return getStore().students.filter((s) => s.school_id === schoolId);
}

export function addStudentDirect(
  school: School,
  data: {
    student_name: string;
    father_name: string;
    class_grade: string;
    stream?: string;
    date_of_birth: string;
  }
): Student {
  const store = getStore();
  const newStudent: Student = {
    id: `std-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
    school_id: school.id,
    school_name: school.school_name,
    school_code: school.school_code || "",
    student_name: data.student_name.trim(),
    father_name: data.father_name.trim(),
    class_grade: data.class_grade,
    stream: data.stream,
    date_of_birth: data.date_of_birth,
    status: "VERIFIED", // Direct add by coordinator is auto-verified
    created_at: new Date().toISOString(),
  };

  store.students.push(newStudent);
  saveStore(store);
  return newStudent;
}

export function addStudentSelfRegister(
  school: School,
  data: {
    student_name: string;
    father_name: string;
    class_grade: string;
    stream?: string;
    date_of_birth: string;
  }
): Student {
  const store = getStore();
  const newStudent: Student = {
    id: `std-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
    school_id: school.id,
    school_name: school.school_name,
    school_code: school.school_code || "",
    student_name: data.student_name.trim(),
    father_name: data.father_name.trim(),
    class_grade: data.class_grade,
    stream: data.stream,
    date_of_birth: data.date_of_birth,
    status: "PENDING_VERIFICATION", // Needs coordinator review & ₹10 fee
    created_at: new Date().toISOString(),
  };

  store.students.push(newStudent);
  saveStore(store);
  return newStudent;
}

export function verifyOnlineStudent(studentId: string): Student | null {
  const store = getStore();
  const student = store.students.find((s) => s.id === studentId);
  if (!student) return null;

  student.status = "VERIFIED";
  saveStore(store);
  return student;
}

export function rejectOnlineStudent(studentId: string): boolean {
  const store = getStore();
  const initialLen = store.students.length;
  store.students = store.students.filter((s) => s.id !== studentId);
  saveStore(store);
  return store.students.length < initialLen;
}

// 3. Roll Number Release
export function releaseRollNumbersForSchool(schoolId?: string): { releasedCount: number } {
  const store = getStore();
  let count = 0;

  store.students.forEach((student) => {
    if (student.status === "VERIFIED" && !student.roll_number) {
      if (!schoolId || student.school_id === schoolId) {
        student.roll_number = store.nextRollNum.toString();
        store.nextRollNum += 1;
        count += 1;
      }
    }
  });

  saveStore(store);
  return { releasedCount: count };
}

// 4. Student Search (Admit Card & Results)
export function findStudentForAdmitCard(rollNumber: string, dob: string): Student | null {
  const store = getStore();
  const cleanRoll = rollNumber.trim();
  const cleanDob = dob.trim();

  return (
    store.students.find(
      (s) => s.roll_number === cleanRoll && s.date_of_birth === cleanDob
    ) || null
  );
}

export function findResultByRollAndDob(rollNumber: string, dob: string): { student: Student; result: StudentResult } | null {
  const student = findStudentForAdmitCard(rollNumber, dob);
  if (!student || !student.roll_number) return null;

  const store = getStore();
  const result = store.results.find((r) => r.roll_number === student.roll_number && r.published);
  if (!result) return null;

  return { student, result };
}

// 5. Online CBT Question Bank & Submission
export function getQuestionsForClass(classGrade: string): ExamQuestion[] {
  const numClass = parseInt(classGrade, 10);
  const group: "5-8" | "9-10" | "11-12" =
    numClass <= 8 ? "5-8" : numClass <= 10 ? "9-10" : "11-12";

  const baseQuestions: ExamQuestion[] = [
    {
      id: 1,
      class_group: group,
      subject: "Hindi Vyakaran",
      question_hi: "'विद्यालय' शब्द का सही संधि-विच्छेद क्या होगा?",
      question_en: "What is the correct Sandhi-Vichchhed of 'Vidyalaya'?",
      options: [
        { key: "A", text_hi: "विद्या + आलय", text_en: "Vidya + Aalaya" },
        { key: "B", text_hi: "विद्य + आलय", text_en: "Vidya + Alaya" },
        { key: "C", text_hi: "विद्या + लय", text_en: "Vidya + Laya" },
        { key: "D", text_hi: "वि + द्यालय", text_en: "Vi + Dyalaya" },
      ],
      correct_answer: "A",
    },
    {
      id: 2,
      class_group: group,
      subject: "English Grammar",
      question_hi: "Choose the correct preposition: 'He is good ___ Mathematics.'",
      question_en: "Choose the correct preposition: 'He is good ___ Mathematics.'",
      options: [
        { key: "A", text_hi: "in", text_en: "in" },
        { key: "B", text_hi: "at", text_en: "at" },
        { key: "C", text_hi: "on", text_en: "on" },
        { key: "D", text_hi: "with", text_en: "with" },
      ],
      correct_answer: "B",
    },
    {
      id: 3,
      class_group: group,
      subject: "Computer & IT",
      question_hi: "कंप्यूटर का 'मस्तिष्क' (Brain of Computer) किसे कहा जाता है?",
      question_en: "Which component is known as the 'Brain of Computer'?",
      options: [
        { key: "A", text_hi: "RAM", text_en: "RAM" },
        { key: "B", text_hi: "Monitor", text_en: "Monitor" },
        { key: "C", text_hi: "CPU", text_en: "CPU" },
        { key: "D", text_hi: "Hard Disk", text_en: "Hard Disk" },
      ],
      correct_answer: "C",
    },
    {
      id: 4,
      class_group: group,
      subject: "Mathematics",
      question_hi: "यदि किसी त्रिभुज के दो कोण 60° और 70° हैं, तो तीसरा कोण क्या होगा?",
      question_en: "If two angles of a triangle are 60° and 70°, what is the third angle?",
      options: [
        { key: "A", text_hi: "40°", text_en: "40°" },
        { key: "B", text_hi: "50°", text_en: "50°" },
        { key: "C", text_hi: "60°", text_en: "60°" },
        { key: "D", text_hi: "30°", text_en: "30°" },
      ],
      correct_answer: "B",
    },
    {
      id: 5,
      class_group: group,
      subject: "General Science",
      question_hi: "पौधों में प्रकाश संश्लेषण (Photosynthesis) के लिए कौन-सी गैस आवश्यक है?",
      question_en: "Which gas is essential for Photosynthesis in plants?",
      options: [
        { key: "A", text_hi: "ऑक्सीजन (Oxygen)", text_en: "Oxygen" },
        { key: "B", text_hi: "नाइट्रोजन (Nitrogen)", text_en: "Nitrogen" },
        { key: "C", text_hi: "कार्बन डाइऑक्साइड (CO2)", text_en: "Carbon Dioxide (CO2)" },
        { key: "D", text_hi: "हाइड्रोजन (Hydrogen)", text_en: "Hydrogen" },
      ],
      correct_answer: "C",
    },
    {
      id: 6,
      class_group: group,
      subject: "Logical Reasoning",
      question_hi: "श्रृंखला को पूरा करें: 2, 6, 12, 20, 30, ?",
      question_en: "Complete the number series: 2, 6, 12, 20, 30, ?",
      options: [
        { key: "A", text_hi: "38", text_en: "38" },
        { key: "B", text_hi: "40", text_en: "40" },
        { key: "C", text_hi: "42", text_en: "42" },
        { key: "D", text_hi: "44", text_en: "44" },
      ],
      correct_answer: "C",
    },
    {
      id: 7,
      class_group: group,
      subject: "Hindi Vyakaran",
      question_hi: "'अंधे की लाठी' मुहावरे का सही अर्थ क्या है?",
      question_en: "What is the correct meaning of the Hindi idiom 'Andhe ki Lathi'?",
      options: [
        { key: "A", text_hi: "एकमात्र सहारा", text_en: "Only support" },
        { key: "B", text_hi: "बहुत कमजोर होना", text_en: "Being very weak" },
        { key: "C", text_hi: "रास्ता भटक जाना", text_en: "Losing the way" },
        { key: "D", text_hi: "क्रोधित होना", text_en: "Getting angry" },
      ],
      correct_answer: "A",
    },
    {
      id: 8,
      class_group: group,
      subject: "English Grammar",
      question_hi: "Identify the synonym of 'Diligent':",
      question_en: "Identify the synonym of 'Diligent':",
      options: [
        { key: "A", text_hi: "Lazy", text_en: "Lazy" },
        { key: "B", text_hi: "Hardworking", text_en: "Hardworking" },
        { key: "C", text_hi: "Careless", text_en: "Careless" },
        { key: "D", text_hi: "Weak", text_en: "Weak" },
      ],
      correct_answer: "B",
    },
    {
      id: 9,
      class_group: group,
      subject: "Computer & IT",
      question_hi: "HTTP का पूर्ण रूप (Full Form) क्या है?",
      question_en: "What is the full form of HTTP?",
      options: [
        { key: "A", text_hi: "HyperText Transfer Protocol", text_en: "HyperText Transfer Protocol" },
        { key: "B", text_hi: "High Transmission Text Program", text_en: "High Transmission Text Program" },
        { key: "C", text_hi: "Hyperlink Tracking Tool", text_en: "Hyperlink Tracking Tool" },
        { key: "D", text_hi: "Hybrid Text Transfer Process", text_en: "Hybrid Text Transfer Process" },
      ],
      correct_answer: "A",
    },
    {
      id: 10,
      class_group: group,
      subject: "General Aptitude",
      question_hi: "यदि 5 पेन का मूल्य ₹60 है, तो 8 पेन का मूल्य कितना होगा?",
      question_en: "If the cost of 5 pens is ₹60, what will be the cost of 8 pens?",
      options: [
        { key: "A", text_hi: "₹84", text_en: "₹84" },
        { key: "B", text_hi: "₹90", text_en: "₹90" },
        { key: "C", text_hi: "₹96", text_en: "₹96" },
        { key: "D", text_hi: "₹100", text_en: "₹100" },
      ],
      correct_answer: "C",
    },
  ];

  return baseQuestions;
}

export function saveExamSubmission(
  rollNumber: string,
  answers: Record<number, "A" | "B" | "C" | "D">
): { marksObtained: number; totalQuestions: number; attemptedCount: number } | null {
  const store = getStore();
  const student = store.students.find((s) => s.roll_number === rollNumber);
  if (!student) return null;

  const questions = getQuestionsForClass(student.class_grade);
  let marks = 0;
  let attempted = 0;

  questions.forEach((q) => {
    const ans = answers[q.id];
    if (ans) {
      attempted += 1;
      if (ans === q.correct_answer) {
        marks += 1;
      }
    }
  });

  const existingIdx = store.results.findIndex((r) => r.roll_number === rollNumber);
  const percentage = Math.round((marks / questions.length) * 100);
  const grade: StudentResult["grade"] =
    percentage >= 90 ? "A+" : percentage >= 80 ? "A" : percentage >= 70 ? "B+" : percentage >= 60 ? "B" : "C";

  const resultRecord: StudentResult = {
    roll_number: rollNumber,
    student_name: student.student_name,
    father_name: student.father_name,
    school_name: student.school_name,
    class_grade: student.class_grade,
    stream: student.stream,
    marks_obtained: marks,
    total_marks: questions.length,
    percentile: Math.min(99.9, Math.max(40, percentage + 5)),
    school_rank: 1,
    district_rank: 1,
    state_rank: 1,
    grade,
    award: percentage >= 80 ? "Certificate of Merit" : "Certificate of Participation",
    published: existingIdx >= 0 ? store.results[existingIdx].published : false,
  };

  if (existingIdx >= 0) {
    store.results[existingIdx] = resultRecord;
  } else {
    store.results.push(resultRecord);
  }

  saveStore(store);
  return {
    marksObtained: marks,
    totalQuestions: questions.length,
    attemptedCount: attempted,
  };
}

// 6. Result Compilation, Rank Computation & Verification
export function getAllResults(): StudentResult[] {
  return getStore().results;
}

export function uploadMarksAndComputeRanks(
  entries: { roll_number: string; marks_obtained: number; total_marks?: number }[]
): { updatedCount: number; skippedRolls: string[] } {
  const store = getStore();
  let updatedCount = 0;
  const skippedRolls: string[] = [];

  entries.forEach((entry) => {
    const cleanRoll = entry.roll_number.trim();
    const student = store.students.find((s) => s.roll_number === cleanRoll);
    if (!student) {
      skippedRolls.push(cleanRoll);
      return;
    }

    const total = entry.total_marks && entry.total_marks > 0 ? entry.total_marks : 50;
    const obtained = Math.max(0, Math.min(total, Number(entry.marks_obtained) || 0));
    const percentage = (obtained / total) * 100;

    const grade: StudentResult["grade"] =
      percentage >= 90
        ? "A+"
        : percentage >= 80
        ? "A"
        : percentage >= 70
        ? "B+"
        : percentage >= 60
        ? "B"
        : "C";

    const existingIdx = store.results.findIndex((r) => r.roll_number === cleanRoll);
    const record: StudentResult = {
      roll_number: cleanRoll,
      student_name: student.student_name,
      father_name: student.father_name,
      school_name: student.school_name,
      class_grade: student.class_grade,
      stream: student.stream,
      marks_obtained: obtained,
      total_marks: total,
      percentile: Number(Math.min(99.9, Math.max(10, percentage * 0.98)).toFixed(1)),
      school_rank: 1,
      district_rank: 1,
      state_rank: 1,
      grade,
      award:
        percentage >= 90
          ? "State Gold Medal & Certificate of Academic Distinction"
          : percentage >= 80
          ? "Certificate of Merit & Silver Medal"
          : "Certificate of Participation",
      published: existingIdx >= 0 ? store.results[existingIdx].published : false,
    };

    if (existingIdx >= 0) {
      store.results[existingIdx] = record;
    } else {
      store.results.push(record);
    }
    updatedCount += 1;
  });

  // Recompute School Rank & State Rank per class
  const byClass: Record<string, StudentResult[]> = {};
  store.results.forEach((r) => {
    const key = r.class_grade;
    if (!byClass[key]) byClass[key] = [];
    byClass[key].push(r);
  });

  Object.values(byClass).forEach((classResults) => {
    classResults.sort((a, b) => b.marks_obtained - a.marks_obtained);
    classResults.forEach((r, idx) => {
      r.state_rank = idx + 1;
      r.district_rank = Math.max(1, Math.ceil((idx + 1) / 2));
    });

    const bySchool: Record<string, StudentResult[]> = {};
    classResults.forEach((r) => {
      if (!bySchool[r.school_name]) bySchool[r.school_name] = [];
      bySchool[r.school_name].push(r);
    });
    Object.values(bySchool).forEach((schList) => {
      schList.sort((a, b) => b.marks_obtained - a.marks_obtained);
      schList.forEach((r, idx) => {
        r.school_rank = idx + 1;
      });
    });
  });

  saveStore(store);
  return { updatedCount, skippedRolls };
}

export function publishAllResults(publish: boolean): number {
  const store = getStore();
  store.results.forEach((r) => {
    r.published = publish;
  });
  saveStore(store);
  return store.results.length;
}

export function verifyCertificateByRoll(rollNumber: string): StudentResult | null {
  const store = getStore();
  return (
    store.results.find(
      (r) => r.roll_number === rollNumber.trim() && r.published
    ) || null
  );
}
