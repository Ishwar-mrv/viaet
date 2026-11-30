"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AdmitCardTemplate from "@/components/AdmitCardTemplate";
import { Printer, ArrowLeft, FileText } from "lucide-react";

interface SchoolInfo {
  school_code: string;
  school_name: string;
  approved_mode: "Online" | "Offline";
}

interface StudentRow {
  id: string;
  student_name: string;
  father_name: string;
  class_grade: string;
  stream?: string;
  date_of_birth: string;
  roll_number?: string;
  status: string;
}

export default function SchoolBatchAdmitCardsPage() {
  const router = useRouter();
  const [school, setSchool] = useState<SchoolInfo | null>(null);
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/school/dashboard");
        if (res.status === 401) {
          router.push("/school/login");
          return;
        }
        const data = await res.json();
        if (data.school) {
          setSchool(data.school);
          const released = (data.students || []).filter(
            (s: StudentRow) => s.status === "VERIFIED" && !!s.roll_number
          );
          setStudents(released);
        }
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center bg-slate-50 text-sm font-bold text-slate-500">
        Preparing Batch Admit Cards...
      </div>
    );
  }

  if (!school) return null;

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4 sm:px-6 lg:px-8 print:bg-white print:p-0">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Non-Print Header */}
        <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <Link
              href="/school/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:underline mb-1"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to School Dashboard</span>
            </Link>
            <h1 className="text-xl font-extrabold text-navy-950">
              Batch Admit Cards ({students.length} Students)
            </h1>
            <p className="text-xs text-slate-600">
              {school.school_name} ({school.school_code})
            </p>
          </div>

          <button
            onClick={() => window.print()}
            disabled={students.length === 0}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-xs sm:text-sm font-extrabold text-white shadow hover:bg-navy-800 disabled:opacity-50"
          >
            <Printer className="h-4 w-4 text-amber-400" />
            <span>Print / Save All PDF</span>
          </button>
        </div>

        {/* Admit Cards Stack */}
        {students.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <FileText className="mx-auto h-10 w-10 text-slate-400 mb-2" />
            <p className="text-sm font-bold text-slate-700">
              Abhi kisi student ka Roll Number VISION IT COMPUTER INSTITUTE TEAM dwara release nahi hua hai.
            </p>
          </div>
        ) : (
          <div className="space-y-8 print:space-y-6">
            {students.map((s) => (
              <AdmitCardTemplate
                key={s.id}
                roll_number={s.roll_number!}
                student_name={s.student_name}
                father_name={s.father_name}
                class_grade={s.class_grade}
                stream={s.stream}
                date_of_birth={s.date_of_birth}
                school_name={school.school_name}
                school_code={school.school_code}
                exam_mode={school.approved_mode}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
