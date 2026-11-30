"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminNav from "@/components/AdminNav";
import {
  Award,
  Upload,
  CheckCircle2,
  Globe,
  EyeOff,
  RefreshCw,
  FileSpreadsheet,
  AlertCircle,
} from "lucide-react";

interface ResultRow {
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
  published: boolean;
}

export default function AdminResultsPage() {
  const router = useRouter();
  const [results, setResults] = useState<ResultRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [csvText, setCsvText] = useState("");
  const [totalMarks, setTotalMarks] = useState("50");
  const [uploading, setUploading] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [toast, setToast] = useState("");
  const [error, setError] = useState("");

  const fetchResults = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/results");
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json();
      if (data.results) {
        setResults(data.results);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResults();
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const content = ev.target?.result;
      if (typeof content === "string") {
        setCsvText(content);
      }
    };
    reader.readAsText(file);
  };

  const handleUploadMarks = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setToast("");

    const lines = csvText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l && !l.toLowerCase().startsWith("roll"));

    const entries = lines
      .map((line) => {
        const parts = line.split(/[,\t]+/).map((p) => p.trim());
        if (parts.length < 2) return null;
        return {
          roll_number: parts[0],
          marks_obtained: Number(parts[1]),
          total_marks: Number(totalMarks) || 50,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null && !isNaN(item.marks_obtained));

    if (entries.length === 0) {
      setError("Kripya sahi format me Roll Number aur Marks darj karein (e.g. 270001, 47).");
      return;
    }

    setUploading(true);
    try {
      const res = await fetch("/api/admin/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "upload", entries }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed.");
      } else {
        setToast(
          `${data.updatedCount} students ke marks update hue aur School/State Ranks automatically calculate ho gayi hain!`
        );
        setCsvText("");
        await fetchResults();
      }
    } finally {
      setUploading(false);
    }
  };

  const handleTogglePublish = async (publishState: boolean) => {
    setPublishing(true);
    setToast("");
    try {
      const res = await fetch("/api/admin/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "publish", published: publishState }),
      });
      const data = await res.json();
      if (res.ok) {
        setToast(
          publishState
            ? `Sabhi ${data.count} results website par PUBLISH ho gaye hain! Students ab /result se certificate download kar sakte hain.`
            : "Results ko temporary unpublish (hide) kar diya gaya hai."
        );
        await fetchResults();
      }
    } finally {
      setPublishing(false);
    }
  };

  const allPublished = results.length > 0 && results.every((r) => r.published);

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      <AdminNav />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        {/* Header & 1-Click Publish Toggle */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-navy-950 sm:text-3xl">
              Result Compilation &amp; Merit Publisher
            </h1>
            <p className="text-xs text-slate-600 sm:text-sm">
              CSV/Excel se marks upload karein, automatic Ranks compute karein aur 1-Click me results publish karein.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={fetchResults}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 shadow-sm"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "motion-safe:animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>

            {allPublished ? (
              <button
                onClick={() => handleTogglePublish(false)}
                disabled={publishing}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-100 px-5 py-2.5 text-xs font-extrabold text-amber-950 hover:bg-amber-200"
              >
                <EyeOff className="h-4 w-4" />
                <span>Unpublish Results</span>
              </button>
            ) : (
              <button
                onClick={() => handleTogglePublish(true)}
                disabled={publishing || results.length === 0}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-md hover:bg-emerald-700 disabled:opacity-50"
              >
                <Globe className="h-4 w-4" />
                <span>Publish All Results ({results.length})</span>
              </button>
            )}
          </div>
        </div>

        {toast && (
          <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs sm:text-sm font-bold text-emerald-900 shadow-sm">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        {error && (
          <div className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-xs sm:text-sm font-bold text-red-800">
            <AlertCircle className="h-5 w-5 text-red-600 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* CSV / Marks Uploader */}
        <form
          onSubmit={handleUploadMarks}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="h-5 w-5 text-navy-900" />
              <h2 className="text-base font-extrabold text-navy-950">
                Upload Marks (CSV File ya Direct Paste)
              </h2>
            </div>

            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-900 hover:bg-blue-100">
              <Upload className="h-3.5 w-3.5" />
              <span>Choose .CSV File</span>
              <input
                type="file"
                accept=".csv,.txt"
                onChange={handleFileUpload}
                className="sr-only"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <div className="sm:col-span-3">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Format: Roll Number, Marks Obtained (Har line me ek student)
              </label>
              <textarea
                rows={4}
                value={csvText}
                onChange={(e) => setCsvText(e.target.value)}
                placeholder={"270001, 47\n270002, 45\n270003, 43"}
                className="w-full rounded-xl border border-slate-300 p-3 font-mono text-xs text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
              />
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Max Marks (Total)
                </label>
                <input
                  type="number"
                  value={totalMarks}
                  onChange={(e) => setTotalMarks(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold text-slate-900 focus:border-navy-900 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={uploading}
                className="w-full rounded-xl bg-navy-900 px-4 py-3 text-xs font-extrabold text-white shadow hover:bg-navy-800 disabled:opacity-60"
              >
                {uploading ? "Computing Ranks..." : "Upload & Compute Ranks"}
              </button>
            </div>
          </div>
        </form>

        {/* Results Table */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-lg font-extrabold text-navy-950 flex items-center gap-2">
              <Award className="h-5 w-5 text-amber-600" />
              <span>Compiled Merit List ({results.length})</span>
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <th className="p-3 font-bold">Roll No</th>
                  <th className="p-3 font-bold">Student Name</th>
                  <th className="p-3 font-bold">School &amp; Class</th>
                  <th className="p-3 font-bold">Marks</th>
                  <th className="p-3 font-bold">Percentile</th>
                  <th className="p-3 font-bold">School Rank</th>
                  <th className="p-3 font-bold">State Rank</th>
                  <th className="p-3 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {results.map((r) => (
                  <tr key={r.roll_number} className="hover:bg-slate-50/70">
                    <td className="p-3 font-mono font-extrabold text-navy-950">
                      {r.roll_number}
                    </td>
                    <td className="p-3 font-bold text-slate-900">
                      {r.student_name}
                      <span className="block text-[10px] font-normal text-slate-500">
                        S/o {r.father_name}
                      </span>
                    </td>
                    <td className="p-3 text-slate-700">
                      {r.school_name}
                      <span className="block text-[10px] text-slate-500">
                        Class {r.class_grade}th{r.stream ? ` • ${r.stream}` : ""}
                      </span>
                    </td>
                    <td className="p-3 font-extrabold text-navy-950">
                      {r.marks_obtained} / {r.total_marks} ({r.grade})
                    </td>
                    <td className="p-3 font-bold text-blue-700">{r.percentile}%</td>
                    <td className="p-3 font-bold">#{r.school_rank}</td>
                    <td className="p-3 font-bold text-amber-700">#{r.state_rank}</td>
                    <td className="p-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          r.published
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {r.published ? "Published" : "Draft"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
