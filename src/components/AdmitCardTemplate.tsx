import React from "react";
import { GraduationCap, ShieldCheck, Monitor, FileText, Calendar, MapPin } from "lucide-react";

export interface AdmitCardProps {
  roll_number: string;
  student_name: string;
  father_name: string;
  class_grade: string;
  stream?: string;
  date_of_birth: string;
  school_name: string;
  school_code: string;
  exam_mode: "Online" | "Offline";
}

export default function AdmitCardTemplate({
  roll_number,
  student_name,
  father_name,
  class_grade,
  stream,
  date_of_birth,
  school_name,
  school_code,
  exam_mode,
}: AdmitCardProps) {
  return (
    <div className="mx-auto max-w-3xl rounded-2xl border-2 border-navy-900 bg-white p-5 sm:p-8 shadow-md print:shadow-none print:border-2 print:border-black break-inside-avoid">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-navy-900 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-amber-400 print:border print:border-black print:text-black print:bg-white">
            <GraduationCap className="h-7 w-7" />
          </div>
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
              VISION IT COMPUTER INSTITUTE
            </p>
            <h2 className="text-lg font-extrabold text-navy-950 sm:text-xl">
              VI-AET 2027 — OFFICIAL ADMIT CARD
            </h2>
            <p className="text-[11px] font-semibold text-slate-600">
              An Inter-School Academic Excellence Assessment (Class 5th to 12th)
            </p>
          </div>
        </div>

        <div className="rounded-xl border-2 border-navy-900 bg-blue-50/70 px-4 py-2 text-center print:bg-white">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
            Exam Roll Number
          </p>
          <p className="text-2xl font-mono font-extrabold tracking-widest text-navy-950">
            {roll_number}
          </p>
        </div>
      </div>

      {/* Candidate Details */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-12">
        <div className="sm:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
            <p className="text-[10px] font-bold uppercase text-slate-500">Student Name</p>
            <p className="mt-0.5 text-sm font-extrabold text-navy-950">{student_name}</p>
          </div>

          <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
            <p className="text-[10px] font-bold uppercase text-slate-500">Father&apos;s Name</p>
            <p className="mt-0.5 text-sm font-extrabold text-navy-950">{father_name}</p>
          </div>

          <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
            <p className="text-[10px] font-bold uppercase text-slate-500">Class &amp; Stream</p>
            <p className="mt-0.5 text-sm font-bold text-navy-950">
              Class {class_grade}th {stream ? `— ${stream}` : ""}
            </p>
          </div>

          <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
            <p className="text-[10px] font-bold uppercase text-slate-500">Date of Birth (DOB)</p>
            <p className="mt-0.5 text-sm font-bold text-navy-950">{date_of_birth}</p>
          </div>

          <div className="sm:col-span-2 rounded-lg bg-slate-50 p-3 border border-slate-200">
            <p className="text-[10px] font-bold uppercase text-slate-500">School Name &amp; Code</p>
            <p className="mt-0.5 text-sm font-bold text-navy-950">
              {school_name}{" "}
              <span className="ml-1 rounded bg-navy-900 px-1.5 py-0.5 text-[10px] font-bold text-amber-300 print:border print:border-black print:bg-white print:text-black">
                {school_code}
              </span>
            </p>
          </div>
        </div>

        {/* Photo Placeholder Box */}
        <div className="sm:col-span-3 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-3 text-center min-h-[120px]">
          <p className="text-[10px] font-bold text-slate-500 uppercase">
            Paste Recent Passport Photo
          </p>
          <p className="mt-1 text-[9px] text-slate-400">
            (School Principal / Coordinator dwara attested)
          </p>
        </div>
      </div>

      {/* Exam Mode & Schedule Strip */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-xl bg-navy-950 p-4 text-white print:bg-slate-100 print:text-black print:border print:border-black">
        <div className="flex items-center gap-2.5">
          {exam_mode === "Online" ? (
            <Monitor className="h-5 w-5 text-amber-400 print:text-black shrink-0" />
          ) : (
            <FileText className="h-5 w-5 text-amber-400 print:text-black shrink-0" />
          )}
          <div>
            <p className="text-[10px] uppercase text-slate-300 print:text-slate-600 font-bold">
              Exam Mode
            </p>
            <p className="text-xs font-extrabold">
              {exam_mode === "Online" ? "Online CBT (Portal)" : "Offline (OMR Sheet)"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Calendar className="h-5 w-5 text-amber-400 print:text-black shrink-0" />
          <div>
            <p className="text-[10px] uppercase text-slate-300 print:text-slate-600 font-bold">
              Exam Date &amp; Time
            </p>
            <p className="text-xs font-extrabold">28 Feb 2027 • 10:00 AM</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <MapPin className="h-5 w-5 text-amber-400 print:text-black shrink-0" />
          <div>
            <p className="text-[10px] uppercase text-slate-300 print:text-slate-600 font-bold">
              Exam Center
            </p>
            <p className="text-xs font-extrabold">Own School Campus</p>
          </div>
        </div>
      </div>

      {/* Guidelines */}
      <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-[11px] text-slate-700 space-y-1">
        <p className="font-extrabold text-navy-950 flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
          Important Instructions (परीक्षार्थियों के लिए निर्देश):
        </p>
        <ul className="list-disc pl-5 space-y-0.5 text-[10px] sm:text-[11px]">
          <li>Exam shuru hone se 30 minute pehle (09:30 AM) apne School Center par upasthit hon.</li>
          <li>
            {exam_mode === "Online"
              ? "Online Exam ke dauran Screenshot lena ya Back button dabana sakht mana hai (aisa karne par Exam turant Lock ho jayega)."
              : "Offline OMR Sheet bharne ke liye keval Blue ya Black Ballpoint Pen ka hi upyog karein."}
          </li>
          <li>Bina Admit Card ke pariksha kaksh me pravesh nahi diya jayega.</li>
        </ul>
      </div>

      {/* Signatures */}
      <div className="mt-6 flex items-end justify-between border-t border-slate-200 pt-4 text-[11px] font-bold text-slate-700">
        <div className="text-center">
          <div className="h-8" />
          <p className="border-t border-slate-400 px-3 pt-1">
            Principal / School Coordinator Seal
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs font-extrabold italic text-navy-900 mb-1">
            Controller of Exam
          </p>
          <p className="border-t border-slate-400 px-3 pt-1">
            VISION IT COMPUTER INSTITUTE
          </p>
        </div>
      </div>
    </div>
  );
}
