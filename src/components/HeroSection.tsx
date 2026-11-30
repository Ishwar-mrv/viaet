import React from "react";
import Link from "next/link";
import { School, UserCheck, ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white pb-14 pt-10 sm:pb-20 sm:pt-14">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
            VISION IT COMPUTER INSTITUTE — Inter-School Academic Assessment
          </p>

          <h1 className="mx-auto mt-3 max-w-4xl text-4xl font-extrabold tracking-tight text-navy-950 sm:text-5xl lg:text-6xl">
            Vision IT Academic<br />Excellence Test{" "}
            <span className="text-blue-700">2027</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-base text-slate-600 sm:text-lg">
            Class 5th – 12th · Hybrid Mode (Online CBT / Offline OMR) · ₹10 Fee
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/school-register"
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-7 py-4 text-sm font-bold text-white shadow-md transition-all hover:bg-navy-800 sm:w-auto"
            >
              <School className="h-5 w-5 text-gold-400" />
              <span>Register School (निःशुल्क)</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/student-register"
              className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-navy-900 bg-white px-7 py-4 text-sm font-bold text-navy-950 transition-all hover:bg-slate-50 sm:w-auto"
            >
              <UserCheck className="h-5 w-5 text-blue-700" />
              <span>Student Registration</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
