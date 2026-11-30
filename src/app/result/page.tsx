"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Award,
  Search,
  Printer,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  GraduationCap,
  Trophy,
  ArrowLeft,
} from "lucide-react";

interface ResultData {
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
  grade: string;
  award?: string;
}

export default function PublicResultPage() {
  const [rollNumber, setRollNumber] = useState("");
  const [dob, setDob] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<ResultData | null>(null);

  const handleCheckResult = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/students/result", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rollNumber, dob }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Result nahi mila.");
      } else {
        setResult(data.result);
      }
    } catch {
      setError("Network error. Kripya dobara prayas karein.");
    } finally {
      setLoading(false);
    }
  };

  const verifyUrl = result
    ? `${typeof window !== "undefined" ? window.location.origin : "https://vi-aet.in"}/verify?roll=${result.roll_number}`
    : "";

  const qrImageUrl = result
    ? `https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent(
      verifyUrl
    )}`
    : "";

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 print:bg-white print:p-0">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Lookup Form (Hidden when printing) */}
        <div className="no-print space-y-6">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
              <Award className="h-3.5 w-3.5 text-amber-700" />
              Official Scorecard &amp; Certificate
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
              Check Result — VI-AET 2027
            </h1>
            <p className="mt-2 text-xs text-slate-600 sm:text-sm">
              Apna 6-digit Roll Number aur Date of Birth (DOB) darj karke Scorecard aur QR-Verified Certificate dekhein.
            </p>
          </div>

          <form
            onSubmit={handleCheckResult}
            className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-md space-y-4"
          >
            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-semibold text-red-800">
                <AlertCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Roll Number (6 Digits) *
                </label>
                <input
                  type="text"
                  required
                  value={rollNumber}
                  onChange={(e) => setRollNumber(e.target.value)}
                  placeholder="e.g. 270001"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-mono font-bold text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Date of Birth (DOB) *
                </label>
                <input
                  type="date"
                  required
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-extrabold text-navy-950 shadow hover:bg-amber-400 disabled:opacity-60"
            >
              <Search className="h-4 w-4" />
              <span>{loading ? "Fetching Result..." : "View Result & Certificate"}</span>
            </button>
          </form>
        </div>

        {/* Scorecard & Official Certificate */}
        {result && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-3 no-print">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-xs sm:text-sm font-extrabold text-white shadow hover:bg-emerald-700"
              >
                <Printer className="h-4 w-4" />
                <span>Print / Download Official Certificate (PDF)</span>
              </button>

              <Link
                href={`/verify?roll=${result.roll_number}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-bold text-blue-900 hover:bg-blue-100"
              >
                <ShieldCheck className="h-4 w-4 text-blue-700" />
                <span>Test QR Verification Link</span>
              </Link>
            </div>

            {/* Private Scorecard Summary */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm no-print">
              <h2 className="text-base font-extrabold text-navy-950 border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <span>Private Scorecard Breakdown</span>
              </h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 text-center">
                <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-200">
                  <p className="text-[11px] font-bold text-slate-500">Marks Obtained</p>
                  <p className="mt-1 text-2xl font-extrabold text-navy-950">
                    {result.marks_obtained}/{result.total_marks}
                  </p>
                </div>
                <div className="rounded-xl bg-blue-50 p-3.5 border border-blue-200">
                  <p className="text-[11px] font-bold text-blue-800">Percentile / Grade</p>
                  <p className="mt-1 text-2xl font-extrabold text-blue-950">
                    {result.percentile}% ({result.grade})
                  </p>
                </div>
                <div className="rounded-xl bg-amber-50 p-3.5 border border-amber-200">
                  <p className="text-[11px] font-bold text-amber-800">School Rank</p>
                  <p className="mt-1 text-2xl font-extrabold text-amber-950">
                    #{result.school_rank}
                  </p>
                </div>
                <div className="rounded-xl bg-emerald-50 p-3.5 border border-emerald-200">
                  <p className="text-[11px] font-bold text-emerald-800">State Rank</p>
                  <p className="mt-1 text-2xl font-extrabold text-emerald-950">
                    #{result.state_rank}
                  </p>
                </div>
              </div>
            </div>

            {/* Official Certificate of Excellence (Printable) */}
            <div className="relative overflow-hidden rounded-2xl border-8 border-double border-navy-900 bg-white p-6 sm:p-12 shadow-xl print:shadow-none print:border-8">
              {/* Top Institute Header */}
              <div className="text-center border-b-2 border-amber-400 pb-6">
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-navy-900 text-amber-400 print:border-2 print:border-black print:bg-white print:text-black">
                  <GraduationCap className="h-8 w-8" />
                </div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-amber-700">
                  VISION IT COMPUTER INSTITUTE
                </p>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-4xl font-serif">
                  CERTIFICATE OF EXCELLENCE
                </h2>
                <p className="mt-1 text-xs font-bold text-slate-600">
                  Vision IT Academic Excellence Test (VI-AET 2027) — Inter-School Assessment
                </p>
              </div>

              {/* Certificate Body */}
              <div className="my-8 text-center space-y-4">
                <p className="text-xs sm:text-sm italic text-slate-600">
                  This certificate is proudly presented to
                </p>
                <h3 className="text-2xl sm:text-4xl font-extrabold text-navy-950 underline decoration-amber-400 decoration-2 underline-offset-8">
                  {result.student_name}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-slate-700">
                  Son / Daughter of <strong className="text-navy-950">{result.father_name}</strong>
                </p>
                <p className="mx-auto max-w-2xl text-xs sm:text-sm text-slate-700 leading-relaxed">
                  from <strong className="text-navy-950">{result.school_name}</strong>, studying in{" "}
                  <strong>
                    Class {result.class_grade}th{result.stream ? ` (${result.stream})` : ""}
                  </strong>
                  , for outstanding academic performance in{" "}
                  <strong>VI-AET 2027</strong> securing{" "}
                  <strong>
                    {result.marks_obtained}/{result.total_marks} Marks ({result.percentile}%ile, Grade {result.grade})
                  </strong>{" "}
                  with <strong>School Rank #{result.school_rank}</strong> and{" "}
                  <strong>State Rank #{result.state_rank}</strong>.
                </p>

                {result.award && (
                  <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-5 py-2 text-xs font-extrabold text-amber-900">
                    <Trophy className="h-4 w-4 text-amber-600" />
                    <span>{result.award}</span>
                  </div>
                )}
              </div>

              {/* Bottom Footer with Dynamic QR Code & Signatures */}
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-slate-200 pt-6">
                {/* Dynamic QR Code */}
                <div className="flex items-center gap-3">
                  <div className="rounded-lg border border-slate-300 bg-white p-1.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={qrImageUrl}
                      alt={`Verify Roll ${result.roll_number}`}
                      width={88}
                      height={88}
                      className="h-20 w-20 object-contain"
                    />
                  </div>
                  <div className="text-left text-[10px] text-slate-600 space-y-0.5">
                    <p className="font-extrabold text-navy-950">SCAN TO VERIFY</p>
                    <p className="font-mono">Roll No: {result.roll_number}</p>
                    <p className="text-emerald-700 font-bold">Official Digital Seal</p>
                  </div>
                </div>

                {/* Official Seal & Signature */}
                <div className="flex items-end gap-8 text-center text-xs font-bold text-slate-700">
                  <div>
                    <div className="mx-auto mb-1 flex h-12 w-12 items-center justify-center rounded-full border-2 border-navy-900 text-[9px] font-extrabold text-navy-900 uppercase">
                      VI-AET
                      <br />
                      SEAL
                    </div>
                    <p className="text-[10px] text-slate-500">Issued: March 2027</p>
                  </div>

                  <div>
                    <p className="text-sm font-extrabold italic text-navy-900 mb-1">
                      Director, Vision IT
                    </p>
                    <p className="border-t border-slate-400 px-3 pt-1 text-[11px]">
                      VISION IT COMPUTER INSTITUTE
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="text-center no-print">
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
