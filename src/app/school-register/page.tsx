"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  School,
  MapPin,
  UserCheck,
  Phone,
  Mail,
  Monitor,
  FileText,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Clock,
} from "lucide-react";

export default function SchoolRegisterPage() {
  const [formData, setFormData] = useState({
    school_name: "",
    school_type: "CBSE",
    address_street: "",
    city: "",
    state: "Chhattisgarh",
    pincode: "",
    requested_mode: "Offline" as "Online" | "Offline",
    principal_name: "",
    coordinator_name: "",
    designation: "",
    coordinator_mobile: "",
    coordinator_email: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submittedSchool, setSubmittedSchool] = useState<{
    school_name: string;
    coordinator_mobile: string;
    requested_mode: string;
  } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const cleanMobile = formData.coordinator_mobile.replace(/\D/g, "");
    if (cleanMobile.length !== 10) {
      setError("Kripya sahi 10-digit WhatsApp / Mobile number darj karein.");
      return;
    }

    if (formData.pincode.replace(/\D/g, "").length !== 6) {
      setError("Kripya sahi 6-digit PIN code darj karein.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/schools/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          coordinator_mobile: cleanMobile,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Registration submit karne me samasya aayi.");
      } else {
        setSubmittedSchool({
          school_name: formData.school_name,
          coordinator_mobile: cleanMobile,
          requested_mode: formData.requested_mode,
        });
      }
    } catch {
      setError("Network error. Kripya apna internet check karke dobara prayas karein.");
    } finally {
      setLoading(false);
    }
  };

  if (submittedSchool) {
    return (
      <div className="min-h-[80vh] bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="w-full max-w-xl rounded-2xl border border-emerald-200 bg-white p-6 shadow-lg sm:p-10 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-10 w-10" />
          </div>

          <h1 className="mt-5 text-2xl font-extrabold text-navy-950 sm:text-3xl">
            School Registration Submitted!
          </h1>
          <p className="mt-2 text-sm font-bold text-emerald-700">
            {submittedSchool.school_name}
          </p>

          <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50/80 p-5 text-left">
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-blue-700 shrink-0 mt-0.5" />
              <div className="space-y-2 text-xs sm:text-sm text-slate-700">
                <p className="font-bold text-navy-950">
                  2 se 4 Ghante me SMS dwara Confirmation Milega
                </p>
                <p className="leading-relaxed">
                  Aapka registration safaltapoorvak prapt ho gaya hai. VISION IT COMPUTER INSTITUTE TEAM dwara verification ke baad{" "}
                  <strong>2 se 4 ghante ke andar</strong> aapki{" "}
                  <strong>School Registration ID</strong> aur{" "}
                  login details aapke registered mobile number par{" "}
                  <strong>SMS ke dwara</strong> bhej di jayengi.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-slate-50 p-4 border border-slate-200 text-xs text-slate-600 text-left space-y-1.5">
            <p>
              <strong>Requested Mode:</strong> {submittedSchool.requested_mode} (VISION IT COMPUTER INSTITUTE TEAM verification ke samay confirm hoga)
            </p>
            <p>
              <strong>Registered Mobile:</strong> {submittedSchool.coordinator_mobile}
            </p>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/school/login"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-bold text-white hover:bg-navy-800 shadow-sm"
            >
              <span>School Coordinator Login</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy-900">
            <School className="h-3.5 w-3.5 text-blue-700" />
            Free Institutional Registration
          </span>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
            School Registration — VI-AET 2027
          </h1>
          <p className="mt-2 text-xs text-slate-600 sm:text-sm">
            Principal ya Authorized School Coordinator dwara yeh form bhara jaye. Approval ke baad SMS par login details milengi.
          </p>
        </div>

        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md sm:p-8 space-y-7"
        >
          {error && (
            <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-xs sm:text-sm font-semibold text-red-800">
              <AlertCircle className="h-5 w-5 text-red-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Section 1: School Details */}
          <div>
            <h2 className="flex items-center gap-2 border-b border-slate-100 pb-2.5 text-base font-extrabold text-navy-950">
              <School className="h-4 w-4 text-blue-700" />
              1. School Information
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="school_name" className="block text-xs font-bold text-slate-700 mb-1.5">
                  School Name (विद्यालय का पूरा नाम) *
                </label>
                <input
                  id="school_name"
                  type="text"
                  name="school_name"
                  required
                  value={formData.school_name}
                  onChange={handleChange}
                  placeholder="e.g. DAV Public Inter College"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                />
              </div>

              <div>
                <label htmlFor="school_type" className="block text-xs font-bold text-slate-700 mb-1.5">
                  School Type / Board *
                </label>
                <select
                  id="school_type"
                  name="school_type"
                  required
                  value={formData.school_type}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                >
                  <option value="CBSE">CBSE</option>
                  <option value="CGBOARD">CGBOARD</option>
                </select>
              </div>

              <div>
                <span className="block text-xs font-bold text-slate-700 mb-1.5">
                  Participation Mode (परीक्षा का माध्यम) *
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <label
                    htmlFor="mode_offline"
                    className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border p-3 text-xs font-bold transition-all ${formData.requested_mode === "Offline"
                      ? "border-navy-900 bg-navy-900 text-white"
                      : "border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100"
                      }`}
                  >
                    <input
                      id="mode_offline"
                      type="radio"
                      name="requested_mode"
                      value="Offline"
                      checked={formData.requested_mode === "Offline"}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <FileText className="h-4 w-4" />
                    <span>Offline (OMR)</span>
                  </label>

                  <label
                    htmlFor="mode_online"
                    className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border p-3 text-xs font-bold transition-all ${formData.requested_mode === "Online"
                      ? "border-navy-900 bg-navy-900 text-white"
                      : "border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100"
                      }`}
                  >
                    <input
                      id="mode_online"
                      type="radio"
                      name="requested_mode"
                      value="Online"
                      checked={formData.requested_mode === "Online"}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <Monitor className="h-4 w-4" />
                    <span>Online (CBT)</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: School Address */}
          <div>
            <h2 className="flex items-center gap-2 border-b border-slate-100 pb-2.5 text-base font-extrabold text-navy-950">
              <MapPin className="h-4 w-4 text-blue-700" />
              2. School Address
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="address_street" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Full Street Address / Landmark *
                </label>
                <input
                  id="address_street"
                  type="text"
                  name="address_street"
                  required
                  value={formData.address_street}
                  onChange={handleChange}
                  placeholder="e.g. Station Road, Near Civil Lines"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                />
              </div>

              <div>
                <label htmlFor="city" className="block text-xs font-bold text-slate-700 mb-1.5">
                  City / District *
                </label>
                <input
                  id="city"
                  type="text"
                  name="city"
                  required
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="e.g. Raipur"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                />
              </div>

              <div>
                <label htmlFor="state" className="block text-xs font-bold text-slate-700 mb-1.5">
                  State *
                </label>
                <input
                  id="state"
                  type="text"
                  name="state"
                  required
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                />
              </div>

              <div>
                <label htmlFor="pincode" className="block text-xs font-bold text-slate-700 mb-1.5">
                  PIN Code (6 Digits) *
                </label>
                <input
                  id="pincode"
                  type="text"
                  name="pincode"
                  required
                  maxLength={6}
                  value={formData.pincode}
                  onChange={handleChange}
                  placeholder="e.g. 492001"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Principal & Coordinator Contact */}
          <div>
            <h2 className="flex items-center gap-2 border-b border-slate-100 pb-2.5 text-base font-extrabold text-navy-950">
              <UserCheck className="h-4 w-4 text-blue-700" />
              3. Principal &amp; Authorized Coordinator Details
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="principal_name" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Principal Name (प्रधानाचार्य का नाम) *
                </label>
                <input
                  id="principal_name"
                  type="text"
                  name="principal_name"
                  required
                  value={formData.principal_name}
                  onChange={handleChange}
                  placeholder="e.g. Dr. R. K. Sharma"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                />
              </div>

              <div>
                <label htmlFor="coordinator_name" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Authorized Coordinator Name *
                </label>
                <input
                  id="coordinator_name"
                  type="text"
                  name="coordinator_name"
                  required
                  value={formData.coordinator_name}
                  onChange={handleChange}
                  placeholder="e.g. Prof. S. N. Verma"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                />
              </div>

              <div>
                <label htmlFor="designation" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Coordinator Designation (पद) *
                </label>
                <input
                  id="designation"
                  type="text"
                  name="designation"
                  required
                  value={formData.designation}
                  onChange={handleChange}
                  placeholder="e.g. Vice Principal / Computer Teacher"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                />
              </div>

              <div>
                <label htmlFor="coordinator_mobile" className="block text-xs font-bold text-slate-700 mb-1.5">
                  School Contact / Mobile Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  <input
                    id="coordinator_mobile"
                    type="tel"
                    name="coordinator_mobile"
                    required
                    maxLength={10}
                    value={formData.coordinator_mobile}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-3 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                  />
                </div>
                <p className="mt-1 text-[11px] font-medium text-blue-700">
                  * Isi number par verification ke baad login SMS bheja jayega.
                </p>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="coordinator_email" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Official School / Coordinator Email *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  <input
                    id="coordinator_email"
                    type="email"
                    name="coordinator_email"
                    required
                    value={formData.coordinator_email}
                    onChange={handleChange}
                    placeholder="e.g. school.office@gmail.com"
                    className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-3 text-sm text-slate-900 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-4 text-base font-extrabold text-white shadow-lg transition-all hover:bg-navy-800 disabled:opacity-60"
            >
              {loading ? "Submitting Registration..." : "Submit School Registration"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
