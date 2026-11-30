"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  UserCheck,
  School,
  CheckCircle2,
  AlertCircle,
  IndianRupee,
  ArrowLeft,
} from "lucide-react";

interface ApprovedSchoolOption {
  id: string;
  school_code: string;
  school_name: string;
  city: string;
  state: string;
}

const STREAMS = [
  "Science (PCM - Maths)",
  "Science (PCB - Biology)",
  "Agriculture (कृषि विज्ञान)",
  "Commerce",
  "Arts / Humanities",
];

export default function StudentSelfRegisterPage() {
  const [schools, setSchools] = useState<ApprovedSchoolOption[]>([]);
  const [loadingSchools, setLoadingSchools] = useState(true);

  const [schoolId, setSchoolId] = useState("");
  const [classGrade, setClassGrade] = useState("10");
  const [stream, setStream] = useState(STREAMS[0]);
  const [studentName, setStudentName] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [dob, setDob] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedData, setSubmittedData] = useState<{
    student_name: string;
    school_name: string;
    class_grade: string;
    stream?: string;
  } | null>(null);

  useEffect(() => {
    const loadSchools = async () => {
      try {
        const res = await fetch("/api/students/self-register");
        const data = await res.json();
        if (data.schools && data.schools.length > 0) {
          setSchools(data.schools);
          setSchoolId(data.schools[0].id);
        }
      } finally {
        setLoadingSchools(false);
      }
    };
    loadSchools();
  }, []);

  const isSeniorClass = classGrade === "11" || classGrade === "12";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!schoolId) {
      setError("Kripya apna registered school select karein.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/students/self-register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          schoolId,
          class_grade: classGrade,
          stream: isSeniorClass ? stream : undefined,
          student_name: studentName.trim(),
          father_name: fatherName.trim(),
          date_of_birth: dob,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Registration submit karne me samasya aayi.");
      } else {
        setSubmittedData(data.student);
      }
    } catch {
      setError("Network error. Kripya apna internet check karke dobara prayas karein.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedData) {
    return (
      <div className="min-h-[80vh] bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="w-full max-w-xl rounded-2xl border border-emerald-200 bg-white p-6 shadow-lg sm:p-10 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-10 w-10" />
          </div>

          <h1 className="mt-5 text-2xl font-extrabold text-navy-950 sm:text-3xl">
            Student Application Submitted!
          </h1>
          <p className="mt-2 text-sm font-bold text-blue-900">
            {submittedData.student_name} • Class {submittedData.class_grade}th
            {submittedData.stream ? ` (${submittedData.stream})` : ""}
          </p>
          <p className="text-xs font-semibold text-slate-600 mt-0.5">
            School: {submittedData.school_name}
          </p>

          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5 text-left">
            <div className="flex items-start gap-3">
              <IndianRupee className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="space-y-1.5 text-xs sm:text-sm text-amber-950">
                <p className="font-extrabold">
                  Agla Kadam: School me ₹10 Fee Jama Karein
                </p>
                <p className="leading-relaxed">
                  Aapka form aapke <strong>School Coordinator ke Dashboard</strong> par bhej diya gaya hai. Kripya school me apne Coordinator ke paas{" "}
                  <strong>₹10 fee jama karke</strong> apna naam verify karwayein. VISION IT COMPUTER INSTITUTE TEAM dwara Roll Number release hone par aap Admit Card download kar sakenge.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
            <button
              onClick={() => {
                setSubmittedData(null);
                setStudentName("");
                setFatherName("");
                setDob("");
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-bold text-white hover:bg-navy-800 shadow-sm"
            >
              <span>Register Another Student</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy-900">
            <UserCheck className="h-3.5 w-3.5 text-blue-700" />
            Student Self-Registration
          </span>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
            Student Registration — VI-AET 2027
          </h1>
          <p className="mt-2 text-xs text-slate-600 sm:text-sm">
            Apna registered school chunein aur apni details submit karein. Form verification ke liye aapke School Coordinator ke paas jayega.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md sm:p-8 space-y-5"
        >
          {error && (
            <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-xs sm:text-sm font-semibold text-red-800">
              <AlertCircle className="h-5 w-5 text-red-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Approved School Selection */}
          <div>
            <label htmlFor="school_id" className="block text-xs font-bold text-slate-700 mb-1.5">
              Select Your School (Kewal Approved Registered Schools) *
            </label>
            {loadingSchools ? (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-500">
                Loading registered schools...
              </div>
            ) : schools.length === 0 ? (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
                Abhi koi approved school list me nahi hai. Apne Principal / Coordinator se{" "}
                <Link href="/school-register" className="font-bold underline">
                  School Register
                </Link>{" "}
                karne ko kahein.
              </div>
            ) : (
              <div className="relative">
                <School className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                <select
                  id="school_id"
                  required
                  value={schoolId}
                  onChange={(e) => setSchoolId(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-3 text-sm font-semibold text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                >
                  {schools.map((sch) => (
                    <option key={sch.id} value={sch.id}>
                      {sch.school_name} ({sch.school_code}) — {sch.city}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Class & Conditional Stream */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="class_grade" className="block text-xs font-bold text-slate-700 mb-1.5">
                Class (कक्षा 5th से 12th) *
              </label>
              <select
                id="class_grade"
                required
                value={classGrade}
                onChange={(e) => setClassGrade(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
              >
                {["5", "6", "7", "8", "9", "10", "11", "12"].map((cls) => (
                  <option key={cls} value={cls}>
                    Class {cls}th
                  </option>
                ))}
              </select>
            </div>

            {isSeniorClass && (
              <div>
                <label htmlFor="stream" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Stream (11th &amp; 12th ke liye) *
                </label>
                <select
                  id="stream"
                  required
                  value={stream}
                  onChange={(e) => setStream(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                >
                  {STREAMS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Student Name */}
          <div>
            <label htmlFor="student_name" className="block text-xs font-bold text-slate-700 mb-1.5">
              Student Full Name (विद्यार्थी का पूरा नाम) *
            </label>
            <input
              id="student_name"
              type="text"
              required
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="e.g. Aarav Kumar"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
            />
          </div>

          {/* Father Name & DOB */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="father_name" className="block text-xs font-bold text-slate-700 mb-1.5">
                Father&apos;s Name (पिता का नाम) *
              </label>
              <input
                id="father_name"
                type="text"
                required
                value={fatherName}
                onChange={(e) => setFatherName(e.target.value)}
                placeholder="e.g. Ramesh Kumar"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
              />
            </div>

            <div>
              <label htmlFor="dob" className="block text-xs font-bold text-slate-700 mb-1.5">
                Date of Birth (जन्म तिथि) *
              </label>
              <input
                id="dob"
                type="date"
                required
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
              />
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-600">
            <strong>Agla Kadam:</strong> Registration submit karne ke baad apne School Coordinator ke paas{" "}
            <strong className="text-navy-950">₹10 pariksha shulk</strong> jama karein taaki aapka admit card release ho sake.
          </div>

          <button
            type="submit"
            disabled={submitting || schools.length === 0}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-4 text-sm font-extrabold text-white shadow-lg transition-all hover:bg-navy-800 disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit Student Registration"}
          </button>
        </form>
      </div>
    </div>
  );
}
