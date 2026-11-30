"use client";

import React, { useState } from "react";
import Link from "next/link";
import AdmitCardTemplate, { AdmitCardProps } from "@/components/AdmitCardTemplate";
import { FileText, Search, Printer, AlertCircle, Monitor, ArrowLeft } from "lucide-react";

export default function PublicAdmitCardPage() {
  const [rollNumber, setRollNumber] = useState("");
  const [dob, setDob] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [admitCard, setAdmitCard] = useState<AdmitCardProps | null>(null);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setAdmitCard(null);

    try {
      const res = await fetch("/api/students/admit-card", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rollNumber, dob }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Admit Card nahi mila.");
      } else {
        setAdmitCard(data.admitCard);
      }
    } catch {
      setError("Network error. Dobara prayas karein.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-8">
        {/* Lookup Form (Hidden when printing) */}
        <div className="no-print space-y-6">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy-900">
              <FileText className="h-3.5 w-3.5 text-blue-700" />
              Hall Ticket Portal
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
              Download Admit Card — VI-AET 2027
            </h1>
            <p className="mt-2 text-xs text-slate-600 sm:text-sm">
              Apna 6-digit Roll Number aur Date of Birth (DOB) darj karke Admit Card download karein.
            </p>
          </div>

          <form
            onSubmit={handleLookup}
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
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-extrabold text-white shadow hover:bg-navy-800 disabled:opacity-60"
            >
              <Search className="h-4 w-4 text-amber-400" />
              <span>{loading ? "Searching..." : "View Admit Card"}</span>
            </button>
          </form>
        </div>

        {/* Rendered Admit Card */}
        {admitCard && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 no-print">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-xs sm:text-sm font-extrabold text-white shadow hover:bg-emerald-700"
              >
                <Printer className="h-4 w-4" />
                <span>Print / Save PDF Admit Card</span>
              </button>

              {admitCard.exam_mode === "Online" && (
                <Link
                  href="/live-exam"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-xs sm:text-sm font-extrabold text-navy-950 shadow hover:bg-amber-400"
                >
                  <Monitor className="h-4 w-4" />
                  <span>Go to Live Online Exam Portal</span>
                </Link>
              )}
            </div>

            <AdmitCardTemplate {...admitCard} />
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
