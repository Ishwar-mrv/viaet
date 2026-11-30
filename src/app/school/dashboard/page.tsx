"use client";

import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  School as SchoolIcon,
  UserPlus,
  Users,
  Clock,
  CheckCircle2,
  XCircle,
  LogOut,
  IndianRupee,
  Lock,
  Monitor,
  FileText,
  Printer,
  Search,
  AlertCircle,
} from "lucide-react";

interface SchoolInfo {
  id: string;
  school_code: string;
  school_name: string;
  city: string;
  state: string;
  approved_mode: "Online" | "Offline";
  coordinator_name: string;
  coordinator_mobile: string;
}

interface StudentItem {
  id: string;
  student_name: string;
  father_name: string;
  class_grade: string;
  stream?: string;
  date_of_birth: string;
  roll_number?: string;
  status: "PENDING_VERIFICATION" | "VERIFIED" | "REJECTED";
  created_at: string;
}

const STREAMS = [
  "Science (PCM - Maths)",
  "Science (PCB - Biology)",
  "Agriculture (कृषि विज्ञान)",
  "Commerce",
  "Arts / Humanities",
];

export default function SchoolDashboardPage() {
  const router = useRouter();
  const [school, setSchool] = useState<SchoolInfo | null>(null);
  const [students, setStudents] = useState<StudentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"add" | "pending" | "roster">("add");

  // Sticky Fast-Entry Form States
  const [classGrade, setClassGrade] = useState("10");
  const [stream, setStream] = useState(STREAMS[0]);
  const [studentName, setStudentName] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [dob, setDob] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const studentNameRef = useRef<HTMLInputElement>(null);

  const fetchDashboard = async () => {
    try {
      const res = await fetch("/api/school/dashboard");
      if (res.status === 401) {
        router.push("/school/login");
        return;
      }
      const data = await res.json();
      if (data.school) {
        setSchool(data.school);
        setStudents(data.students || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleLogout = async () => {
    await fetch("/api/school/login", { method: "DELETE" });
    router.push("/school/login");
    router.refresh();
  };

  const isSeniorClass = classGrade === "11" || classGrade === "12";

  const handleDirectAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setSuccessMsg("");

    if (!studentName.trim() || !fatherName.trim() || !dob) {
      setFormError("Kripya Student Name, Father's Name aur DOB sabhi bharein.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/school/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          class_grade: classGrade,
          stream: isSeniorClass ? stream : undefined,
          student_name: studentName.trim(),
          father_name: fatherName.trim(),
          date_of_birth: dob,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || "Error adding student.");
      } else {
        setStudents((prev) => [data.student, ...prev]);
        setSuccessMsg(`Added: ${data.student.student_name} (Class ${classGrade}${isSeniorClass ? ` - ${stream}` : ""})`);
        // Sticky Fast-Entry: Keep Class & Stream locked, clear only Name, Father Name, DOB!
        setStudentName("");
        setFatherName("");
        setDob("");
        // Auto-focus back on Student Name for rapid keyboard entry
        setTimeout(() => {
          studentNameRef.current?.focus();
        }, 50);
      }
    } catch {
      setFormError("Network error. Dobara prayas karein.");
    } finally {
      setSubmitting(false);
    }
  };

  const handlePendingAction = async (studentId: string, action: "verify" | "reject") => {
    const res = await fetch("/api/school/students", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ studentId, action }),
    });
    if (res.ok) {
      await fetchDashboard();
    }
  };

  if (loading) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center bg-slate-50 text-sm font-bold text-slate-500">
        Loading School Coordinator Dashboard...
      </div>
    );
  }

  if (!school) return null;

  const pendingStudents = students.filter((s) => s.status === "PENDING_VERIFICATION");
  const verifiedStudents = students.filter((s) => s.status === "VERIFIED");
  const releasedCount = verifiedStudents.filter((s) => !!s.roll_number).length;

  const filteredRoster = verifiedStudents.filter(
    (s) =>
      s.student_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.father_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.roll_number && s.roll_number.includes(searchQuery))
  );

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* Top School Info & Approved Mode Banner */}
      <div className="bg-navy-950 text-white border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-amber-500 px-2.5 py-0.5 text-xs font-extrabold text-navy-950">
                  ID: {school.school_code}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-0.5 text-xs font-bold ${
                    school.approved_mode === "Online"
                      ? "bg-blue-600/30 text-blue-200 border border-blue-500/40"
                      : "bg-emerald-600/30 text-emerald-200 border border-emerald-500/40"
                  }`}
                >
                  {school.approved_mode === "Online" ? (
                    <Monitor className="h-3.5 w-3.5" />
                  ) : (
                    <FileText className="h-3.5 w-3.5" />
                  )}
                  <span>Approved Mode: {school.approved_mode}</span>
                </span>
              </div>
              <h1 className="text-xl font-extrabold sm:text-2xl">{school.school_name}</h1>
              <p className="text-xs text-slate-300">
                Coordinator: <strong className="text-white">{school.coordinator_name}</strong> ({school.coordinator_mobile}) • {school.city}, {school.state}
              </p>
            </div>

            {/* Fee Audit & Logout */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-xl bg-navy-900 border border-slate-800 px-4 py-2.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Verified Students / Fee (₹10 each)
                </p>
                <p className="text-base font-extrabold text-amber-400 flex items-center gap-1.5">
                  <span>{verifiedStudents.length} Students</span>
                  <span className="text-slate-500">•</span>
                  <span className="inline-flex items-center">
                    <IndianRupee className="h-3.5 w-3.5" />
                    {verifiedStudents.length * 10}
                  </span>
                </p>
              </div>

              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-navy-900 px-4 py-3 text-xs font-bold text-slate-200 hover:bg-red-950/60 hover:text-red-300 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800 pt-4">
            <button
              onClick={() => setActiveTab("add")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
                activeTab === "add"
                  ? "bg-amber-500 text-navy-950 shadow"
                  : "bg-navy-900 text-slate-300 hover:bg-navy-800"
              }`}
            >
              <UserPlus className="h-4 w-4" />
              <span>Direct Add Student (Fast Entry)</span>
            </button>

            <button
              onClick={() => setActiveTab("pending")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
                activeTab === "pending"
                  ? "bg-amber-500 text-navy-950 shadow"
                  : "bg-navy-900 text-slate-300 hover:bg-navy-800"
              }`}
            >
              <Clock className="h-4 w-4" />
              <span>Online Applications ({pendingStudents.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("roster")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
                activeTab === "roster"
                  ? "bg-amber-500 text-navy-950 shadow"
                  : "bg-navy-900 text-slate-300 hover:bg-navy-800"
              }`}
            >
              <Users className="h-4 w-4" />
              <span>Verified Student Roster ({verifiedStudents.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* TAB 1: Sticky Fast-Entry Form */}
        {activeTab === "add" && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <form
                onSubmit={handleDirectAdd}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md sm:p-8 space-y-5"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h2 className="text-lg font-extrabold text-navy-950">
                      Method 1: Coordinator Direct Student Entry
                    </h2>
                    <p className="text-xs text-slate-500">
                      Class aur Stream ek baar set karein (Locked rahega), fir tezi se bacchon ke naam add karein.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-800 border border-blue-200">
                    <Lock className="h-3 w-3" />
                    Sticky Class/Stream
                  </span>
                </div>

                {formError && (
                  <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-800">
                    <AlertCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                    <span>{formError}</span>
                  </div>
                )}

                {successMsg && (
                  <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-bold text-emerald-800">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>{successMsg}</span>
                  </div>
                )}

                {/* Sticky Class & Stream Section */}
                <div className="rounded-xl bg-blue-50/70 border border-blue-200 p-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-extrabold text-navy-950 mb-1.5">
                      Class (5th to 12th) — Sticky *
                    </label>
                    <select
                      value={classGrade}
                      onChange={(e) => setClassGrade(e.target.value)}
                      className="w-full rounded-xl border border-blue-300 bg-white px-3.5 py-2.5 text-sm font-bold text-navy-950 focus:border-navy-900 focus:outline-none"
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
                      <label className="block text-xs font-extrabold text-navy-950 mb-1.5">
                        Stream (11th &amp; 12th) — Sticky *
                      </label>
                      <select
                        value={stream}
                        onChange={(e) => setStream(e.target.value)}
                        className="w-full rounded-xl border border-blue-300 bg-white px-3.5 py-2.5 text-sm font-bold text-navy-950 focus:border-navy-900 focus:outline-none"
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

                {/* Rapid Student Fields */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Student Name (विद्यार्थी का नाम) *
                    </label>
                    <input
                      ref={studentNameRef}
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Enter Student Full Name"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Father&apos;s Name (पिता का नाम) *
                      </label>
                      <input
                        type="text"
                        required
                        value={fatherName}
                        onChange={(e) => setFatherName(e.target.value)}
                        placeholder="Enter Father's Name"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Date of Birth (जन्म तिथि) *
                      </label>
                      <input
                        type="date"
                        required
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-navy-800 disabled:opacity-60"
                >
                  <UserPlus className="h-4 w-4 text-amber-400" />
                  <span>
                    {submitting ? "Saving Student..." : "Save Student & Add Next (Enter)"}
                  </span>
                </button>
              </form>
            </div>

            {/* Right: Recent Added Preview */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-sm font-extrabold text-navy-950 border-b border-slate-100 pb-3">
                  Recently Added Students ({verifiedStudents.length})
                </h3>
                {verifiedStudents.length === 0 ? (
                  <p className="py-8 text-center text-xs text-slate-500">
                    Abhi tak koi student add nahi hua hai.
                  </p>
                ) : (
                  <div className="mt-3 divide-y divide-slate-100 max-h-[380px] overflow-y-auto">
                    {verifiedStudents.slice(0, 10).map((s) => (
                      <div key={s.id} className="py-2.5 flex items-center justify-between gap-2">
                        <div>
                          <p className="text-xs font-bold text-navy-950">{s.student_name}</p>
                          <p className="text-[11px] text-slate-500">
                            S/o {s.father_name} • Class {s.class_grade}th
                            {s.stream ? ` (${s.stream.split(" ")[0]})` : ""}
                          </p>
                        </div>
                        <span
                          className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                            s.roll_number
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {s.roll_number ? `Roll: ${s.roll_number}` : "Pending Roll No"}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Online Self-Registered Pending Students */}
        {activeTab === "pending" && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 border-b border-slate-100 pb-4">
              <h2 className="text-lg font-extrabold text-navy-950">
                Method 2: Online Self-Registered Applications ({pendingStudents.length})
              </h2>
              <p className="text-xs text-slate-600 mt-1">
                In students ne website se khud form bhara hai. ₹10 fee collect karne ke baad <strong>[Verify &amp; Accept]</strong> karein.
              </p>
            </div>

            {pendingStudents.length === 0 ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500 mb-2" />
                <p className="text-sm font-bold text-slate-700">
                  Koi pending online application nahi hai.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {pendingStudents.map((s) => (
                  <div
                    key={s.id}
                    className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 space-y-3"
                  >
                    <div>
                      <span className="inline-block rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                        PENDING ₹10 FEE &amp; VERIFY
                      </span>
                      <h3 className="mt-1.5 text-base font-extrabold text-navy-950">
                        {s.student_name}
                      </h3>
                      <p className="text-xs text-slate-600">
                        Father: <strong>{s.father_name}</strong>
                      </p>
                      <p className="text-xs text-slate-600">
                        Class: <strong>{s.class_grade}th</strong>
                        {s.stream ? ` • ${s.stream}` : ""}
                      </p>
                      <p className="text-xs text-slate-500">DOB: {s.date_of_birth}</p>
                    </div>

                    <div className="flex gap-2 pt-2 border-t border-amber-200/60">
                      <button
                        onClick={() => handlePendingAction(s.id, "verify")}
                        className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Verify &amp; Accept</span>
                      </button>
                      <button
                        onClick={() => handlePendingAction(s.id, "reject")}
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-50"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        <span>Reject</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Final Verified Student Roster */}
        {activeTab === "roster" && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-extrabold text-navy-950">
                  Final Verified Student Roster ({verifiedStudents.length})
                </h2>
                <p className="text-xs text-slate-500">
                  {releasedCount > 0
                    ? `${releasedCount} students ke Roll Numbers VISION IT COMPUTER INSTITUTE TEAM dwara release ho chuke hain.`
                    : "VISION IT COMPUTER INSTITUTE TEAM dwara Roll Number release karne ke baad Admit Card download unlock hoga."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search name / roll no..."
                    className="rounded-xl border border-slate-300 pl-9 pr-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
                  />
                </div>

                {releasedCount > 0 && (
                  <Link
                    href="/school/admit-cards"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2 text-xs font-bold text-white hover:bg-navy-800 shadow-sm"
                  >
                    <Printer className="h-4 w-4 text-amber-400" />
                    <span>Print All Admit Cards</span>
                  </Link>
                )}
              </div>
            </div>

            {filteredRoster.length === 0 ? (
              <p className="py-10 text-center text-xs text-slate-500">
                Koi verified student record nahi mila.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                      <th className="p-3 font-bold">Roll No</th>
                      <th className="p-3 font-bold">Student Name</th>
                      <th className="p-3 font-bold">Father&apos;s Name</th>
                      <th className="p-3 font-bold">Class &amp; Stream</th>
                      <th className="p-3 font-bold">DOB</th>
                      <th className="p-3 font-bold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredRoster.map((s) => (
                      <tr key={s.id} className="hover:bg-slate-50/70">
                        <td className="p-3 font-extrabold text-navy-950">
                          {s.roll_number ? (
                            <span className="rounded bg-blue-100 px-2 py-0.5 text-navy-900 font-mono">
                              {s.roll_number}
                            </span>
                          ) : (
                            <span className="text-slate-400 font-normal">Pending</span>
                          )}
                        </td>
                        <td className="p-3 font-bold text-slate-900">{s.student_name}</td>
                        <td className="p-3 text-slate-600">{s.father_name}</td>
                        <td className="p-3 text-slate-700">
                          Class {s.class_grade}th{s.stream ? ` — ${s.stream}` : ""}
                        </td>
                        <td className="p-3 text-slate-600">{s.date_of_birth}</td>
                        <td className="p-3">
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                            <CheckCircle2 className="h-3 w-3" />
                            Verified
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
