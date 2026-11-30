import React from "react";
import { Calendar, IndianRupee, Clock } from "lucide-react";

export default function DatesAndFeeSection() {
  const schedule = [
    {
      event: "School & Student Registration Start",
      event_hi: "पंजीकरण प्रारंभ",
      date: "15 January 2027",
    },
    {
      event: "Registration Last Date",
      event_hi: "अंतिम तिथि",
      date: "15 February 2027",
    },
    {
      event: "Roll Number & Admit Card Release",
      event_hi: "रोल नंबर एवं प्रवेश पत्र",
      date: "20 February 2027",
    },
    {
      event: "VI-AET 2027 Exam (At School Center)",
      event_hi: "परीक्षा तिथि",
      date: "28 February 2027",
    },
    {
      event: "Result & Certificate Declaration",
      event_hi: "परिणाम एवं प्रमाण-पत्र",
      date: "10 March 2027",
    },
  ];

  return (
    <section id="dates" className="bg-slate-50 py-16 sm:py-24 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Dates */}
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">
              Important Dates
            </h2>
            <p className="mt-1 text-sm text-slate-500">VI-AET 2027 — Exam Schedule</p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="divide-y divide-slate-100">
                {schedule.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col justify-between gap-2 p-4 sm:flex-row sm:items-center sm:px-6 hover:bg-slate-50/80 transition-colors"
                  >
                    <div>
                      <p className="text-sm font-bold text-navy-950">{item.event}</p>
                      <p className="text-xs text-slate-500">{item.event_hi}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-navy-900 border border-slate-200 whitespace-nowrap">
                      <Clock className="h-3.5 w-3.5 text-blue-700" />
                      {item.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Fee Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border-2 border-navy-900 bg-white p-6 shadow-md sm:p-8">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-100">
                  <IndianRupee className="h-8 w-8 text-amber-800 font-bold" />
                </span>
                <div>
                  <span className="text-4xl font-extrabold text-navy-950">₹10</span>
                  <span className="ml-2 text-sm font-bold text-slate-500">/ Student</span>
                  <p className="mt-0.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                    Exam Fee: ₹10 / Student (Payable at School Campus)
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-2 border-t border-slate-100 pt-5 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-navy-900 shrink-0" />
                  Vidyalaya panjikaran (School Registration) sabhi ke liye nishulk hai.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-navy-900 shrink-0" />
                  Portal par kisi bhi tarah ka online payment nahi liya jata — shulk kewal school me jama hoga.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-navy-900 shrink-0" />
                  Self-register karne wale vidyarthi bhi ₹10 shulk apne School Coordinator ke paas jama karein.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
