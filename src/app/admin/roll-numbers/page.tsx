"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminNav from "@/components/AdminNav";
import {
  Hash,
  CheckCircle2,
  Clock,
  Users,
  Sparkles,
  RefreshCw,
  Filter,
} from "lucide-react";

interface SchoolSummary {
  id: string;
  school_code: string;
  school_name: string;
  approved_mode: "Online" | "Offline";
  total_verified: number;
  released_count: number;
  pending_count: number;
}

interface StudentRow {
  id: string;
  school_id: string;
  school_code: string;
  school_name: string;
  student_name: string;
  father_name: string;
  class_grade: string;
  stream?: string;
  date_of_birth: string;
  roll_number?: string;
}

export default function AdminRollNumbersPage() {
  const router = useRouter();
  const [schools, setSchools] = useState<SchoolSummary[]>([]);
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [releasingId, setReleasingId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState("");
  const [schoolFilter, setSchoolFilter] = useState("ALL");

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/roll-numbers");
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json();
      if (data.schools) {
        setSchools(data.schools);
        setStudents(data.students || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRelease = async (schoolId?: string) => {
    setReleasingId(schoolId || "ALL");
    setToastMsg("");
    try {
      const res = await fetch("/api/admin/roll-numbers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ schoolId }),
      });
      const data = await res.json();
      if (res.ok) {
        setToastMsg(
          data.releasedCount > 0
            ? `${data.releasedCount} students ke Short 6-Digit Roll Numbers aur Admit Cards release ho gaye hain!`
            : "Sabhi verified students ko pehle hi Roll Numbers allot kiye ja chuke hain."
        );
        await fetchData();
      }
    } finally {
      setReleasingId(null);
    }
  };

  const totalVerified = students.length;
  const totalReleased = students.filter((s) => !!s.roll_number).length;
  const totalPending = totalVerified - totalReleased;

  const filteredStudents =
    schoolFilter === "ALL"
      ? students
      : students.filter((s) => s.school_id === schoolFilter);

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      <AdminNav />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        {/* Header & Master Release Button */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-navy-950 sm:text-3xl">
              Roll Number &amp; Admit Card Release Engine
            </h1>
            <p className="text-xs text-slate-600 sm:text-sm">
              Verified students ke liye Short 6-Digit Numeric Roll Numbers (e.g. 270001) generate aur release karein.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={fetchData}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 shadow-sm"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "motion-safe:animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>

            <button
              onClick={() => handleRelease()}
              disabled={totalPending === 0 || releasingId !== null}
              className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-xs font-extrabold text-white shadow-md hover:bg-navy-800 disabled:opacity-50"
            >
              <Sparkles className="h-4 w-4 text-amber-400" />
              <span>
                {releasingId === "ALL"
                  ? "Releasing..."
                  : `Release All Pending (${totalPending})`}
              </span>
            </button>
          </div>
        </div>

        {/* Toast Notification */}
        {toastMsg && (
          <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs sm:text-sm font-bold text-emerald-900 shadow-sm">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* 3 Summary Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">Total Verified Students</span>
              <Users className="h-5 w-5 text-navy-900" />
            </div>
            <p className="mt-2 text-3xl font-extrabold text-navy-950">{totalVerified}</p>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-800">Released Roll Numbers</span>
              <Hash className="h-5 w-5 text-emerald-700" />
            </div>
            <p className="mt-2 text-3xl font-extrabold text-emerald-900">{totalReleased}</p>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-800">Pending Roll Release</span>
              <Clock className="h-5 w-5 text-amber-700" />
            </div>
            <p className="mt-2 text-3xl font-extrabold text-amber-900">{totalPending}</p>
          </div>
        </div>

        {/* School-Wise Release Cards */}
        <section>
          <h2 className="mb-4 text-lg font-extrabold text-navy-950">
            School-Wise Roll Number Status
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {schools.map((sch) => (
              <div
                key={sch.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-navy-900 px-2 py-0.5 text-[11px] font-extrabold text-amber-300">
                      {sch.school_code}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">
                      Mode: {sch.approved_mode}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-base font-extrabold text-navy-950">
                    {sch.school_name}
                  </h3>
                  <div className="mt-3 grid grid-cols-3 gap-2 text-center rounded-xl bg-slate-50 p-2.5 border border-slate-100 text-xs">
                    <div>
                      <p className="font-extrabold text-navy-950">{sch.total_verified}</p>
                      <p className="text-[10px] text-slate-500">Verified</p>
                    </div>
                    <div>
                      <p className="font-extrabold text-emerald-700">{sch.released_count}</p>
                      <p className="text-[10px] text-slate-500">Released</p>
                    </div>
                    <div>
                      <p className="font-extrabold text-amber-700">{sch.pending_count}</p>
                      <p className="text-[10px] text-slate-500">Pending</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleRelease(sch.id)}
                  disabled={sch.pending_count === 0 || releasingId !== null}
                  className="w-full rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-700 disabled:bg-slate-200 disabled:text-slate-500 transition-colors"
                >
                  {sch.pending_count === 0
                    ? "All Roll Numbers Released"
                    : releasingId === sch.id
                      ? "Releasing..."
                      : `Release ${sch.pending_count} Roll Numbers`}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Master Student Roster Table */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4">
            <h2 className="text-lg font-extrabold text-navy-950">
              Master Student Roll List ({filteredStudents.length})
            </h2>

            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-slate-400" />
              <select
                value={schoolFilter}
                onChange={(e) => setSchoolFilter(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 focus:border-navy-900 focus:outline-none"
              >
                <option value="ALL">All Approved Schools</option>
                {schools.map((sch) => (
                  <option key={sch.id} value={sch.id}>
                    {sch.school_name} ({sch.school_code})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <th className="p-3 font-bold">Roll Number</th>
                  <th className="p-3 font-bold">Student Name</th>
                  <th className="p-3 font-bold">Father&apos;s Name</th>
                  <th className="p-3 font-bold">School</th>
                  <th className="p-3 font-bold">Class &amp; Stream</th>
                  <th className="p-3 font-bold">DOB</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredStudents.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/70">
                    <td className="p-3 font-extrabold">
                      {s.roll_number ? (
                        <span className="rounded bg-blue-100 px-2.5 py-1 font-mono text-navy-950">
                          {s.roll_number}
                        </span>
                      ) : (
                        <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="p-3 font-bold text-slate-900">{s.student_name}</td>
                    <td className="p-3 text-slate-600">{s.father_name}</td>
                    <td className="p-3 text-slate-700">
                      <span className="font-semibold">{s.school_name}</span>{" "}
                      <span className="text-[10px] text-slate-500">({s.school_code})</span>
                    </td>
                    <td className="p-3 text-slate-700">
                      Class {s.class_grade}th{s.stream ? ` — ${s.stream}` : ""}
                    </td>
                    <td className="p-3 text-slate-600">{s.date_of_birth}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
