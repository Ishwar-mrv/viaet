"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminNav from "@/components/AdminNav";
import {
  School as SchoolIcon,
  CheckCircle2,
  Clock,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Monitor,
  FileText,
  RefreshCw,
  Send,
  Users,
} from "lucide-react";

interface EnrichedSchool {
  id: string;
  school_code?: string;
  school_name: string;
  address_street: string;
  city: string;
  state: string;
  pincode: string;
  school_type: string;
  requested_mode: "Online" | "Offline";
  approved_mode?: "Online" | "Offline";
  principal_name: string;
  coordinator_name: string;
  designation: string;
  coordinator_mobile: string;
  coordinator_email: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  created_at: string;
  verified_students_count: number;
  pending_students_count: number;
}

export default function AdminSchoolsPage() {
  const router = useRouter();
  const [schools, setSchools] = useState<EnrichedSchool[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedModes, setSelectedModes] = useState<Record<string, "Online" | "Offline">>({});
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [smsToast, setSmsToast] = useState<{
    schoolName: string;
    mobile: string;
    smsText: string;
  } | null>(null);

  const fetchSchools = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/schools");
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json();
      if (data.schools) {
        setSchools(data.schools);
        const modeMap: Record<string, "Online" | "Offline"> = {};
        data.schools.forEach((s: EnrichedSchool) => {
          modeMap[s.id] = s.approved_mode || s.requested_mode;
        });
        setSelectedModes(modeMap);
      }
    } catch {
      // handled silently
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchools();
  }, []);

  const handleApproveOrUpdate = async (
    schoolId: string,
    modeOverride?: "Online" | "Offline"
  ) => {
    const mode = modeOverride || selectedModes[schoolId] || "Offline";
    setProcessingId(schoolId);
    try {
      const res = await fetch("/api/admin/schools/approve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ schoolId, approvedMode: mode }),
      });

      const data = await res.json();
      if (res.ok && data.school) {
        setSmsToast({
          schoolName: data.school.school_name,
          mobile: data.school.coordinator_mobile,
          smsText: data.smsText,
        });
        await fetchSchools();
      }
    } finally {
      setProcessingId(null);
    }
  };

  const pendingSchools = schools.filter((s) => s.status === "PENDING");
  const approvedSchools = schools.filter((s) => s.status === "APPROVED");

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNav />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-navy-950 sm:text-3xl">
              School Verification &amp; Approvals
            </h1>
            <p className="text-xs text-slate-600 sm:text-sm">
              Pending schools ko verify karein, final Online/Offline mode set karein, aur 1-click me School ID &amp; SMS bhejein.
            </p>
          </div>
          <button
            onClick={fetchSchools}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 shadow-sm"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "motion-safe:animate-spin" : ""}`} />
            <span>Refresh List</span>
          </button>
        </div>

        {/* SMS Notification Toast */}
        {smsToast && (
          <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-5 shadow-md">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-900 font-extrabold text-sm">
                  <Send className="h-4 w-4 text-emerald-700" />
                  <span>School Approved &amp; SMS Credentials Dispatched!</span>
                </div>
                <p className="text-xs text-emerald-800">
                  <strong>To:</strong> {smsToast.schoolName} ({smsToast.mobile})
                </p>
                <div className="rounded-lg bg-white p-3 text-xs text-slate-700 border border-emerald-200 font-mono">
                  {smsToast.smsText}
                </div>
              </div>
              <div className="flex flex-col gap-2 shrink-0">
                <a
                  href={`https://wa.me/91${smsToast.mobile}?text=${encodeURIComponent(
                    smsToast.smsText
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 shadow-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send on WhatsApp</span>
                </a>
                <button
                  onClick={() => setSmsToast(null)}
                  className="text-xs font-bold text-slate-500 hover:text-slate-700"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Section 1: Pending Verification Queue */}
        <section>
          <div className="mb-4 flex items-center gap-2">
            <Clock className="h-5 w-5 text-amber-600" />
            <h2 className="text-lg font-extrabold text-navy-950">
              Pending Approval Queue ({pendingSchools.length})
            </h2>
          </div>

          {loading ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              Loading school applications...
            </div>
          ) : pendingSchools.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
              <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-500 mb-2" />
              <p className="text-sm font-bold text-slate-700">
                Koi pending school application nahi hai.
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Naye schools jab /school-register se apply karenge tab yahan dikhenge.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {pendingSchools.map((school) => (
                <div
                  key={school.id}
                  className="rounded-2xl border-2 border-amber-200 bg-white p-5 shadow-sm space-y-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block rounded bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                        PENDING VERIFICATION
                      </span>
                      <h3 className="mt-1.5 text-lg font-extrabold text-navy-950">
                        {school.school_name}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500">
                        {school.school_type} • Requested:{" "}
                        <strong className="text-navy-900">{school.requested_mode}</strong>
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600 border-t border-slate-100 pt-3">
                    <p className="flex items-start gap-2">
                      <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <span>
                        {school.address_street}, {school.city}, {school.state} - {school.pincode}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <span>
                        Coordinator: <strong>{school.coordinator_name}</strong> ({school.designation}) •{" "}
                        <strong className="text-navy-950">{school.coordinator_mobile}</strong>
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <span>
                        Principal: {school.principal_name} • {school.coordinator_email}
                      </span>
                    </p>
                  </div>

                  {/* Mode Override & 1-Click Approve */}
                  <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        Final Approved Mode (VISION IT TEAM Decision):
                      </label>
                      <div className="flex gap-2">
                        {(["Offline", "Online"] as const).map((mode) => (
                          <button
                            key={mode}
                            type="button"
                            onClick={() =>
                              setSelectedModes((prev) => ({
                                ...prev,
                                [school.id]: mode,
                              }))
                            }
                            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold border transition-colors ${
                              selectedModes[school.id] === mode
                                ? "bg-navy-900 text-white border-navy-900"
                                : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
                            }`}
                          >
                            {mode === "Online" ? (
                              <Monitor className="h-3.5 w-3.5" />
                            ) : (
                              <FileText className="h-3.5 w-3.5" />
                            )}
                            <span>{mode}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => handleApproveOrUpdate(school.id)}
                      disabled={processingId === school.id}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-xs font-extrabold text-white shadow hover:bg-emerald-700 disabled:opacity-60"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>
                        {processingId === school.id
                          ? "Approving..."
                          : "Approve & Send SMS"}
                      </span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Section 2: Approved Schools */}
        <section>
          <div className="mb-4 flex items-center gap-2">
            <SchoolIcon className="h-5 w-5 text-emerald-700" />
            <h2 className="text-lg font-extrabold text-navy-950">
              Approved Schools ({approvedSchools.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {approvedSchools.map((school) => {
              const smsMsg = `Dear Coordinator, Aapka school ${school.school_name} VI-AET 2027 ke liye approve hai (Mode: ${school.approved_mode}). School ID: ${school.school_code}, Password: ${school.coordinator_mobile}. - VISION IT COMPUTER INSTITUTE`;
              return (
                <div
                  key={school.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-lg bg-navy-900 px-2.5 py-1 text-xs font-extrabold text-amber-300 tracking-wide">
                        {school.school_code}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          school.approved_mode === "Online"
                            ? "bg-blue-100 text-blue-900"
                            : "bg-slate-100 text-slate-800"
                        }`}
                      >
                        Mode: {school.approved_mode}
                      </span>
                    </div>

                    <h3 className="mt-3 text-base font-extrabold text-navy-950">
                      {school.school_name}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {school.city}, {school.state} • {school.school_type}
                    </p>

                    <div className="mt-3 space-y-1 text-xs text-slate-600 border-t border-slate-100 pt-3">
                      <p>
                        <strong>Coordinator:</strong> {school.coordinator_name}
                      </p>
                      <p>
                        <strong>Contact Mobile:</strong>{" "}
                        <span className="font-mono font-bold text-navy-950">
                          {school.coordinator_mobile}
                        </span>
                      </p>
                      <p className="flex items-center gap-1.5 pt-1 text-emerald-700 font-bold">
                        <Users className="h-3.5 w-3.5" />
                        <span>
                          {school.verified_students_count} Verified Students (₹
                          {school.verified_students_count * 10} Fee)
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Quick Actions: Switch Mode & WhatsApp */}
                  <div className="border-t border-slate-100 pt-3 flex items-center justify-between gap-2">
                    <button
                      onClick={() =>
                        handleApproveOrUpdate(
                          school.id,
                          school.approved_mode === "Online" ? "Offline" : "Online"
                        )
                      }
                      disabled={processingId === school.id}
                      className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-100"
                    >
                      Switch to {school.approved_mode === "Online" ? "Offline" : "Online"}
                    </button>

                    <a
                      href={`https://wa.me/91${school.coordinator_mobile}?text=${encodeURIComponent(
                        smsMsg
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 text-[11px] font-bold text-emerald-800 hover:bg-emerald-100"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp ID</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
