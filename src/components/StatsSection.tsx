import React from "react";
import { GraduationCap, Layers, MonitorCheck, Zap } from "lucide-react";

export default function StatsSection() {
  const stats = [
    {
      icon: GraduationCap,
      value: "Class 5 – 12",
      label: "CGBOARD & CBSE",
      desc: "CGBOARD aur CBSE affiliated sabhi schools participate kar sakte hain.",
    },
    {
      icon: Layers,
      value: "5 Streams",
      label: "Class 11th & 12th",
      desc: "Science (PCM/PCB), Agriculture, Commerce, Arts — alag paper har stream ke liye.",
    },
    {
      icon: MonitorCheck,
      value: "Online + Offline",
      label: "School Center",
      desc: "Computer Lab me Online CBT ya school campus me OMR Sheet — dono available.",
    },
    {
      icon: Zap,
      value: "2–4 Hours",
      label: "SMS Approval",
      desc: "Registration ke baad School ID aur login confirmation seedha coordinator ke mobile par.",
    },
  ];

  return (
    <section className="relative z-10 -mt-6 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-labelledby="highlights-heading">
      <h2 id="highlights-heading" className="sr-only">Key Examination Highlights</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="inline-flex rounded-lg bg-slate-100 p-2.5">
                <Icon className="h-6 w-6 text-navy-900" />
              </span>

              <div className="mt-4">
                <p className="text-2xl font-extrabold text-navy-950 sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs font-bold uppercase tracking-wider text-amber-700">
                  {item.label}
                </p>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
