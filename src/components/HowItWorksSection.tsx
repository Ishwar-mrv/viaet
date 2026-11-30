import React from "react";
import Link from "next/link";
import {
  ClipboardCheck,
  MessageSquare,
  Users2,
  FileBadge2,
  ArrowRight,
  School,
} from "lucide-react";

export default function HowItWorksSection() {
  const steps = [
    {
      step: "01",
      title: "School Registration",
      desc: "Principal ya coordinator basic details aur preferred mode (Online/Offline) bhar kar form submit karein.",
      icon: ClipboardCheck,
      note: "School registration free hai",
    },
    {
      step: "02",
      title: "School Verification & Login via SMS",
      desc: "2–4 ghante me School ID aur login details coordinator ke mobile par SMS se prapt hongi.",
      icon: MessageSquare,
      note: "Direct SMS delivery",
    },
    {
      step: "03",
      title: "Student Registration",
      desc: "Coordinator dashboard se students add karein ya students khud website se apna school select karke register karein.",
      icon: Users2,
      note: "₹10 per student fee vidyalaya me jama hogi",
    },
    {
      step: "04",
      title: "Admit Card, Exam & Certification",
      desc: "VISION IT COMPUTER INSTITUTE TEAM dwara roll numbers aur admit cards release kiye jayenge. Exam ke baad result aur QR-verified certificate download karein.",
      icon: FileBadge2,
      note: "Printable admit cards & certificates",
    },
  ];

  return (
    <section id="about" className="bg-slate-50 py-16 sm:py-24 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
            VI-AET 2027 — Assessment Process (प्रक्रिया)
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            School registration se result tak — poora process ek hi jagah.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
                    {item.step}
                  </span>
                  <Icon className="h-5 w-5 text-navy-900" />
                </div>

                <h3 className="mt-5 text-base font-bold text-navy-950">{item.title}</h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed flex-1">
                  {item.desc}
                </p>

                <p className="mt-4 text-[11px] font-bold text-slate-500 border-t border-slate-100 pt-3">
                  {item.note}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-10 flex items-center justify-between gap-6 rounded-2xl bg-navy-950 p-6 text-white sm:p-8">
          <div>
            <h3 className="text-lg font-bold sm:text-xl">
              Register Your School for VI-AET 2027
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Nishulk sansthanik panjikaran — 2 minute me complete karein.
            </p>
          </div>
          <Link
            href="/school-register"
            className="shrink-0 flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-extrabold text-navy-950 shadow transition-colors hover:bg-amber-400"
          >
            <School className="h-4 w-4" />
            Register Now
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
