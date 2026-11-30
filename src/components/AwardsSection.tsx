import React from "react";
import { Trophy, Medal, Award, ShieldCheck, Star, QrCode } from "lucide-react";

export default function AwardsSection() {
  const schoolAwards = [
    {
      title: "Best Academic School Trophy",
      title_hi: "सर्वश्रेष्ठ विद्यालय सम्मान",
      desc: "Highest average score aur maximum participation wale top schools ko Grand Trophy se sammanit kiya jayega.",
      icon: Trophy,
      color: "bg-amber-100 text-amber-800 border-amber-200",
    },
    {
      title: "Principal & Coordinator Memento",
      title_hi: "प्रधानाचार्य एवं समन्वयक सम्मान",
      desc: "Sahyogi principal aur coordinator ko Samman Patra aur Memento pradan kiya jayega.",
      icon: Star,
      color: "bg-blue-100 text-navy-900 border-blue-200",
    },
    {
      title: "School Merit Report",
      title_hi: "विद्यालय स्तरीय मेरिट सूची",
      desc: "Har school ko class-wise aur stream-wise complete merit analytics report milegi.",
      icon: ShieldCheck,
      color: "bg-emerald-100 text-emerald-800 border-emerald-200",
    },
  ];

  const studentAwards = [
    {
      title: "District & State Rank Medals",
      desc: "Class aur stream-wise top rankers ko Gold, Silver, Bronze Medals aur Excellence Trophy.",
      icon: Medal,
    },
    {
      title: "School Topper Certificate",
      desc: "Har school me pratyek class ke topper ko Merit Certificate aur Medal.",
      icon: Award,
    },
    {
      title: "QR-Verified Certificate",
      desc: "Sabhi students ko QR Code se verify hone wala official digital certificate milega.",
      icon: QrCode,
    },
  ];

  return (
    <section id="awards" className="bg-white py-16 sm:py-24 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
            Awards &amp; Recognition
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Shreshtha pradarshan karne wale vidyarthiyon, vidyalayon evam pradhanacharyon ka samman.
          </p>
        </div>

        {/* School Honors */}
        <div className="mt-10">
          <h3 className="mb-5 text-xs font-extrabold uppercase tracking-wider text-navy-900">
            Institutional Honors (विद्यालय एवं संस्था सम्मान)
          </h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {schoolAwards.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm transition-all hover:border-amber-300 hover:bg-white hover:shadow-md"
                >
                  <div className={`inline-flex rounded-xl border p-3 ${item.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h4 className="mt-4 text-base font-extrabold text-navy-950">{item.title}</h4>
                  <p className="text-xs font-semibold text-amber-700">{item.title_hi}</p>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Student Honors */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-navy-950 p-6 text-white shadow-lg sm:p-8">
          <h3 className="mb-6 text-xs font-extrabold uppercase tracking-wider text-amber-300">
            Student Honors &amp; Medals (विद्यार्थी पुरस्कार)
          </h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {studentAwards.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="rounded-xl border border-slate-800 bg-navy-900/80 p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h4 className="text-sm font-bold text-white">{item.title}</h4>
                  </div>
                  <p className="mt-3 text-xs text-slate-300 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
