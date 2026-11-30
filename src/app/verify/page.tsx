"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ShieldCheck, AlertCircle, Award, ArrowLeft, Search, CheckCircle2 } from "lucide-react";

interface VerifiedCert {
  roll_number: string;
  student_name: string;
  father_name: string;
  school_name: string;
  class_grade: string;
  stream?: string;
  marks_obtained: number;
  total_marks: number;
  grade: string;
  school_rank: number;
  state_rank: number;
  award?: string;
}

function VerifyContent() {
  const searchParams = useSearchParams();
  const initialRoll = searchParams.get("roll") || "";

  const [rollInput, setRollInput] = useState(initialRoll);
  const [loading, setLoading] = useState(false);
  const [cert, setCert] = useState<VerifiedCert | null>(null);
  const [error, setError] = useState("");

  const verifyRoll = async (roll: string) => {
    if (!roll.trim()) return;
    setLoading(true);
    setError("");
    setCert(null);

    try {
      const res = await fetch(`/api/students/result?roll=${encodeURIComponent(roll.trim())}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Certificate verify nahi ho saka.");
      } else {
        setCert(data.certificate);
      }
    } catch {
      setError("Network error.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialRoll) {
      verifyRoll(initialRoll);
    }
  }, [initialRoll]);

  return (
    <div className="min-h-[80vh] bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-xl space-y-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold text-emerald-900">
            <ShieldCheck className="h-4 w-4 text-emerald-700" />
            Official QR Certificate Verification
          </span>
          <h1 className="mt-3 text-2xl font-extrabold text-navy-950 sm:text-3xl">
            Verify VI-AET 2027 Certificate
          </h1>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            verifyRoll(rollInput);
          }}
          className="flex gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"
        >
          <input
            type="text"
            required
            value={rollInput}
            onChange={(e) => setRollInput(e.target.value)}
            placeholder="Enter Roll Number (e.g. 270001)"
            className="flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-mono font-bold text-slate-900 focus:border-navy-900 focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-navy-800"
          >
            <Search className="h-4 w-4" />
            <span>{loading ? "..." : "Verify"}</span>
          </button>
        </form>

        {error && (
          <div className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-5 text-xs sm:text-sm font-semibold text-red-800">
            <AlertCircle className="h-5 w-5 text-red-600 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {cert && (
          <div className="rounded-2xl border-2 border-emerald-400 bg-white p-6 shadow-md space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <div>
                <p className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Verified Official Certificate</span>
                </p>
                <h2 className="text-lg font-extrabold text-navy-950">
                  {cert.student_name}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 text-xs text-slate-700 sm:grid-cols-2">
              <p>
                <strong>Roll Number:</strong>{" "}
                <span className="font-mono font-bold text-navy-950">{cert.roll_number}</span>
              </p>
              <p>
                <strong>Father&apos;s Name:</strong> {cert.father_name}
              </p>
              <p className="sm:col-span-2">
                <strong>School:</strong> {cert.school_name}
              </p>
              <p>
                <strong>Class:</strong> Class {cert.class_grade}th
                {cert.stream ? ` (${cert.stream})` : ""}
              </p>
              <p>
                <strong>Score:</strong> {cert.marks_obtained}/{cert.total_marks} (Grade {cert.grade})
              </p>
              <p>
                <strong>School Rank:</strong> #{cert.school_rank}
              </p>
              <p>
                <strong>State Rank:</strong> #{cert.state_rank}
              </p>
            </div>

            {cert.award && (
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs font-bold text-amber-900 flex items-center gap-2">
                <Award className="h-4 w-4 text-amber-700 shrink-0" />
                <span>{cert.award}</span>
              </div>
            )}

            <p className="text-[11px] text-slate-500 text-center pt-2 border-t border-slate-100">
              Authenticated by <strong>VISION IT COMPUTER INSTITUTE</strong> — VI-AET 2027
            </p>
          </div>
        )}

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-navy-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center text-sm text-slate-500">
          Verifying Certificate...
        </div>
      }
    >
      <VerifyContent />
    </Suspense>
  );
}
