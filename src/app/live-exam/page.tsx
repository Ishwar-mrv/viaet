"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import {
  Monitor,
  Clock,
  ShieldAlert,
  Lock,
  Unlock,
  CheckCircle2,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Send,
  ArrowLeft,
  Eraser,
} from "lucide-react";

interface ExamQuestionItem {
  id: number;
  subject: string;
  question_hi: string;
  question_en: string;
  options: {
    key: "A" | "B" | "C" | "D";
    text_hi: string;
    text_en: string;
  }[];
}

interface StudentProfile {
  roll_number: string;
  student_name: string;
  father_name: string;
  school_name: string;
  school_code: string;
  class_grade: string;
  stream?: string;
}

type Stage = "login" | "instructions" | "live" | "submitted";

export default function LiveExamPage() {
  const [stage, setStage] = useState<Stage>("login");

  // Login State
  const [rollNumber, setRollNumber] = useState("");
  const [dob, setDob] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);

  // Exam Data
  const [student, setStudent] = useState<StudentProfile | null>(null);
  const [questions, setQuestions] = useState<ExamQuestionItem[]>([]);
  const [agreedRules, setAgreedRules] = useState(false);

  // Live Exam State
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, "A" | "B" | "C" | "D">>({});
  const [markedReview, setMarkedReview] = useState<Record<number, boolean>>({});
  const [timeLeft, setTimeLeft] = useState(60 * 60); // 60 minutes in seconds

  // Anti-Cheat Dual Lock State
  const [isLocked, setIsLocked] = useState(false);
  const [lockReason, setLockReason] = useState("");
  const [unlockPin, setUnlockPin] = useState("");
  const [unlockError, setUnlockError] = useState("");
  const [unlocking, setUnlocking] = useState(false);

  // Submission State
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{
    submittedAt: string;
    totalQuestions: number;
    attemptedCount: number;
  } | null>(null);

  const answersRef = useRef(answers);
  answersRef.current = answers;

  const storageKey = student ? `vi_aet_exam_${student.roll_number}` : "";

  // Auto-save to localStorage
  useEffect(() => {
    if (stage === "live" && storageKey) {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ answers, markedReview, timeLeft })
      );
    }
  }, [answers, markedReview, timeLeft, stage, storageKey]);

  const handleFinalSubmit = useCallback(
    async (isAuto = false) => {
      if (!student || submitting) return;
      setSubmitting(true);
      setShowSubmitModal(false);

      try {
        const res = await fetch("/api/exam/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            rollNumber: student.roll_number,
            answers: answersRef.current,
          }),
        });
        const data = await res.json();
        if (res.ok) {
          if (storageKey) localStorage.removeItem(storageKey);
          setSubmissionResult({
            submittedAt: data.submittedAt,
            totalQuestions: data.totalQuestions,
            attemptedCount: data.attemptedCount,
          });
          setIsLocked(false);
          setStage("submitted");
        }
      } finally {
        setSubmitting(false);
      }
    },
    [student, submitting, storageKey]
  );

  // 60-Minute Live Countdown Timer
  useEffect(() => {
    if (stage !== "live" || isLocked) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleFinalSubmit(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [stage, isLocked, handleFinalSubmit]);

  // Trigger Lock Helper
  const triggerExamLock = useCallback(
    (reason: string) => {
      if (stage !== "live" || isLocked) return;
      setLockReason(reason);
      setIsLocked(true);
    },
    [stage, isLocked]
  );

  // Strict Anti-Screenshot & Back-Button Auto-Lock Listeners
  useEffect(() => {
    if (stage !== "live") return;

    // 1. Push dummy history state to trap Back button
    window.history.pushState(null, "", window.location.href);

    const handlePopState = () => {
      window.history.pushState(null, "", window.location.href);
      triggerExamLock(
        "Back button dabane ya exam window se bahar jaane ki koshish detect hui hai."
      );
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      // PrintScreen, Ctrl+P, Ctrl+S, Ctrl+U, Ctrl+Shift+I/S, F12, Meta+Shift+3/4/5
      if (
        e.key === "PrintScreen" ||
        (e.ctrlKey && ["p", "s", "u"].includes(key)) ||
        (e.ctrlKey && e.shiftKey && ["i", "s", "c", "j"].includes(key)) ||
        (e.metaKey && e.shiftKey && ["3", "4", "5", "s"].includes(key)) ||
        e.key === "F12"
      ) {
        e.preventDefault();
        triggerExamLock(
          "Screenshot lene ya restricted shortcut dabane ki koshish detect hui hai."
        );
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        triggerExamLock(
          "Screen switch, minimize ya mobile screenshot capture attempt detect hua hai."
        );
      }
    };

    const handleBlur = () => {
      triggerExamLock(
        "Exam window se focus hatne (app switch / screenshot tool) ke karan exam lock kar diya gaya hai."
      );
    };

    window.addEventListener("popstate", handlePopState);
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("blur", handleBlur);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("blur", handleBlur);
    };
  }, [stage, triggerExamLock]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoading(true);

    try {
      const res = await fetch("/api/exam/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rollNumber, dob }),
      });

      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Login failed.");
      } else {
        setStudent(data.student);
        setQuestions(data.questions || []);

        // Restore auto-saved state if present
        const savedRaw = localStorage.getItem(`vi_aet_exam_${data.student.roll_number}`);
        if (savedRaw) {
          try {
            const saved = JSON.parse(savedRaw);
            if (saved.answers) setAnswers(saved.answers);
            if (saved.markedReview) setMarkedReview(saved.markedReview);
            if (typeof saved.timeLeft === "number" && saved.timeLeft > 0) {
              setTimeLeft(saved.timeLeft);
            }
          } catch {
            // ignore corrupted storage
          }
        }
        setStage("instructions");
      }
    } catch {
      setLoginError("Network error. Kripya apna internet check karein.");
    } finally {
      setLoading(false);
    }
  };

  const handleUnlockExam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!student) return;
    setUnlockError("");
    setUnlocking(true);

    try {
      const res = await fetch("/api/exam/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rollNumber: student.roll_number,
          pin: unlockPin,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setUnlockError(data.error || "Galat PIN.");
      } else {
        setUnlockPin("");
        setLockReason("");
        setIsLocked(false);
      }
    } catch {
      setUnlockError("Network error.");
    } finally {
      setUnlocking(false);
    }
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  };

  // STAGE 1: LOGIN
  if (stage === "login") {
    return (
      <div className="min-h-[82vh] bg-slate-50 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-amber-400 shadow-lg">
              <Monitor className="h-8 w-8" />
            </div>
            <h1 className="mt-4 text-2xl font-extrabold text-navy-950 sm:text-3xl">
              Live Online Exam Portal
            </h1>
            <p className="mt-1.5 text-xs text-slate-600 sm:text-sm">
              Kewal Online Mode schools ke students ke liye. Apna Short Roll Number aur DOB darj karein.
            </p>
          </div>

          <form
            onSubmit={handleLogin}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md sm:p-8 space-y-5"
          >
            {loginError && (
              <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-semibold text-red-800">
                <AlertTriangle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                <span>{loginError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Roll Number (6 Digits) *
              </label>
              <input
                type="text"
                required
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                placeholder="e.g. 270003"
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

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-navy-800 disabled:opacity-60"
            >
              {loading ? "Verifying..." : "Proceed to Exam Instructions"}
            </button>
          </form>

          <div className="text-center">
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

  // STAGE 2: CANDIDATE VERIFICATION & GUIDELINES
  if (stage === "instructions" && student) {
    return (
      <div className="min-h-[85vh] bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-md sm:p-8 space-y-6">
          <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h1 className="text-xl font-extrabold text-navy-950 sm:text-2xl">
                Candidate Verification &amp; Exam Rules
              </h1>
              <p className="text-xs text-slate-500">
                Test shuru karne se pehle apni details aur niyamawali dhyan se padhein.
              </p>
            </div>
            <span className="rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-mono font-extrabold text-amber-300">
              Roll No: {student.roll_number}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 rounded-xl bg-slate-50 p-4 border border-slate-200 text-xs">
            <p>
              <strong>Student Name:</strong> {student.student_name}
            </p>
            <p>
              <strong>Father&apos;s Name:</strong> {student.father_name}
            </p>
            <p>
              <strong>Class:</strong> Class {student.class_grade}th{" "}
              {student.stream ? `(${student.stream})` : ""}
            </p>
            <p>
              <strong>School:</strong> {student.school_name}
            </p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-700">
            <h2 className="font-extrabold text-navy-950">
              Pariksha ke Mukhya Niyam (Exam Guidelines):
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Kul Samay: <strong>60 Minutes</strong> | Kul Prashn:{" "}
                <strong>{questions.length} MCQs</strong>.
              </li>
              <li>Har sahi uttar ke liye 1 ank milega. Koi negative marking nahi hai.</li>
              <li>
                Har click par aapka uttar automatically save hota rahega. Samay poora hote hi (00:00) test{" "}
                <strong>auto-submit</strong> ho jayega.
              </li>
            </ul>

            <div className="rounded-xl border-2 border-red-200 bg-red-50 p-4 text-xs text-red-900 space-y-1.5">
              <p className="font-extrabold flex items-center gap-1.5">
                <ShieldAlert className="h-4 w-4 text-red-700" />
                Exam Security &amp; Fair Play Guidelines:
              </p>
              <p>
                1. Test ke dauran <strong>Screenshot lena sakht mana hai</strong> — aisa karne par test security lock ho jayega.
              </p>
              <p>
                2. Browser ya Mobile ka <strong>Back button dabane ya doosra tab kholne par</strong> test security lock ho jayega.
              </p>
              <p>
                3. Lock hone par keval aapke School Coordinator ya VISION IT COMPUTER INSTITUTE TEAM dwara hi test resume kiya ja sakega.
              </p>
            </div>
          </div>

          <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 cursor-pointer">
            <input
              type="checkbox"
              checked={agreedRules}
              onChange={(e) => setAgreedRules(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-slate-300 text-navy-900 focus:ring-navy-900"
            />
            <span className="text-xs sm:text-sm font-bold text-navy-950">
              Maine sabhi niyam dhyan se padh liye hain aur main niyamawali ka palan karne ke liye taiyar hoon.
            </span>
          </label>

          <button
            onClick={() => setStage("live")}
            disabled={!agreedRules}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-4 text-sm font-extrabold text-white shadow-lg hover:bg-emerald-700 disabled:bg-slate-300 disabled:text-slate-500"
          >
            <span>Start Live Exam Now</span>
          </button>
        </div>
      </div>
    );
  }

  // STAGE 4: POST-EXAM ACKNOWLEDGMENT
  if (stage === "submitted" && student && submissionResult) {
    return (
      <div className="min-h-[80vh] bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="w-full max-w-xl rounded-2xl border border-emerald-200 bg-white p-6 shadow-lg sm:p-10 text-center space-y-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-10 w-10" />
          </div>

          <h1 className="text-2xl font-extrabold text-navy-950 sm:text-3xl">
            Dhanyawad! Exam Submitted Successfully
          </h1>
          <p className="text-sm font-bold text-slate-700">
            {student.student_name} (Roll No: {student.roll_number})
          </p>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs sm:text-sm text-slate-700 space-y-2 text-left">
            <p>
              <strong>Total Questions:</strong> {submissionResult.totalQuestions}
            </p>
            <p>
              <strong>Attempted Questions:</strong> {submissionResult.attemptedCount}
            </p>
            <p>
              <strong>Submission Time:</strong> {submissionResult.submittedAt}
            </p>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            Aapke answers surakshit save ho gaye hain. Final Result <strong>10 March 2027</strong> ko Ghoshit hoga, jise aap apne Roll Number aur DOB se dekh sakenge.
          </p>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-bold text-white hover:bg-navy-800 shadow"
          >
            <span>Back to Main Website</span>
          </Link>
        </div>
      </div>
    );
  }

  // STAGE 3: LIVE EXAM INTERFACE
  const currentQ = questions[currentIdx];
  const attemptedCount = Object.keys(answers).length;
  const isDangerTime = timeLeft <= 300; // Under 5 mins

  return (
    <div
      className="min-h-screen bg-slate-100 select-none pb-12"
      onContextMenu={(e) => e.preventDefault()}
      onCopy={(e) => e.preventDefault()}
    >
      {/* EXAM LOCKED FULLSCREEN OVERLAY */}
      {isLocked && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/95 p-4 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl border-2 border-red-500 bg-white p-6 shadow-2xl sm:p-8 text-center space-y-5">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
              <Lock className="h-9 w-9" />
            </div>

            <div>
              <span className="inline-block rounded-full bg-red-100 px-3 py-0.5 text-[11px] font-extrabold text-red-800 uppercase">
                Security Violation
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-red-700">
                EXAM LOCKED!
              </h2>
              <p className="mt-2 text-xs sm:text-sm font-semibold text-slate-700">
                {lockReason}
              </p>
            </div>

            <form
              onSubmit={handleUnlockExam}
              className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3 text-left"
            >
              <label className="block text-xs font-bold text-navy-950">
                Invigilator / School Coordinator Unlock PIN *
              </label>
              <p className="text-[11px] text-slate-500">
                Resume karne ke liye School Coordinator apna Registered Mobile Number (ya Authorized PIN) enter karein.
              </p>
              {unlockError && (
                <p className="text-xs font-bold text-red-600">{unlockError}</p>
              )}
              <input
                type="password"
                required
                value={unlockPin}
                onChange={(e) => setUnlockPin(e.target.value)}
                placeholder="Enter Authorized PIN"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-navy-900 focus:outline-none"
              />
              <button
                type="submit"
                disabled={unlocking}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-extrabold text-white hover:bg-emerald-700"
              >
                <Unlock className="h-4 w-4" />
                <span>{unlocking ? "Verifying PIN..." : "Unlock & Resume Exam"}</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MANUAL SUBMIT CONFIRMATION MODAL */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-extrabold text-navy-950">
              Confirm Exam Submission?
            </h3>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs space-y-1.5">
              <p>
                Total Questions: <strong>{questions.length}</strong>
              </p>
              <p className="text-emerald-700">
                Answered: <strong>{attemptedCount}</strong>
              </p>
              <p className="text-amber-700">
                Unanswered: <strong>{questions.length - attemptedCount}</strong>
              </p>
            </div>
            <p className="text-xs text-slate-600">
              Ek baar submit karne ke baad aap uttar nahi badal sakenge.
            </p>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 rounded-xl border border-slate-300 bg-white py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={() => handleFinalSubmit(false)}
                disabled={submitting}
                className="flex-1 rounded-xl bg-emerald-600 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-700"
              >
                {submitting ? "Submitting..." : "Yes, Submit Exam"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LIVE EXAM TOP HEADER */}
      <div className="sticky top-0 z-30 bg-navy-950 text-white border-b border-slate-800 shadow">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold text-amber-400">
              VI-AET 2027 LIVE EXAM
            </p>
            <p className="text-xs text-slate-300">
              {student?.student_name} • Roll: <strong className="text-white">{student?.roll_number}</strong>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-sm font-extrabold border ${isDangerTime
                ? "bg-red-600 text-white border-red-400 animate-pulse"
                : "bg-navy-900 text-amber-300 border-slate-700"
                }`}
            >
              <Clock className="h-4 w-4" />
              <span>{formatTime(timeLeft)}</span>
            </div>

            <button
              onClick={() => setShowSubmitModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-emerald-700 shadow"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Submit Exam</span>
            </button>
          </div>
        </div>
      </div>

      {/* MAIN EXAM BODY */}
      {currentQ && (
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Question Area */}
          <div className="lg:col-span-8 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="rounded-lg bg-blue-100 px-3 py-1 text-xs font-extrabold text-navy-900">
                  Question {currentIdx + 1} of {questions.length}
                </span>
                <span className="text-xs font-bold text-slate-500">
                  Subject: {currentQ.subject}
                </span>
              </div>

              {/* Bilingual Question */}
              <div className="space-y-2">
                <p className="text-base sm:text-lg font-bold text-navy-950 leading-relaxed">
                  {currentQ.question_hi}
                </p>
                {currentQ.question_en !== currentQ.question_hi && (
                  <p className="text-sm text-slate-600 font-medium">
                    {currentQ.question_en}
                  </p>
                )}
              </div>

              {/* 4 Options */}
              <div className="space-y-3">
                {currentQ.options.map((opt) => {
                  const selected = answers[currentQ.id] === opt.key;
                  return (
                    <label
                      key={opt.key}
                      className={`flex cursor-pointer items-center gap-3.5 rounded-xl border-2 p-4 transition-all ${selected
                        ? "border-navy-900 bg-blue-50/70 shadow-sm"
                        : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                        }`}
                    >
                      <input
                        type="radio"
                        name={`q-${currentQ.id}`}
                        checked={selected}
                        onChange={() =>
                          setAnswers((prev) => ({ ...prev, [currentQ.id]: opt.key }))
                        }
                        className="sr-only"
                      />
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold border ${selected
                          ? "bg-navy-900 text-white border-navy-900"
                          : "bg-slate-100 text-slate-700 border-slate-300"
                          }`}
                      >
                        {opt.key}
                      </span>
                      <div className="text-sm font-semibold text-slate-900">
                        <span>{opt.text_hi}</span>
                        {opt.text_en !== opt.text_hi && (
                          <span className="ml-1.5 text-xs text-slate-500">
                            ({opt.text_en})
                          </span>
                        )}
                      </div>
                    </label>
                  );
                })}
              </div>

              {/* Bottom Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => {
                        const copy = { ...prev };
                        delete copy[currentQ.id];
                        return copy;
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    <Eraser className="h-3.5 w-3.5" />
                    <span>Clear</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setMarkedReview((prev) => ({
                        ...prev,
                        [currentQ.id]: !prev[currentQ.id],
                      }))
                    }
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition-colors ${markedReview[currentQ.id]
                      ? "border-purple-600 bg-purple-100 text-purple-900"
                      : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                  >
                    <Bookmark className="h-3.5 w-3.5" />
                    <span>{markedReview[currentQ.id] ? "Marked" : "Review"}</span>
                  </button>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={currentIdx === 0}
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Previous</span>
                  </button>

                  <button
                    type="button"
                    disabled={currentIdx === questions.length - 1}
                    onClick={() =>
                      setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
                    }
                    className="inline-flex items-center gap-1 rounded-xl bg-navy-900 px-5 py-2 text-xs font-bold text-white hover:bg-navy-800 disabled:opacity-40"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Question Palette */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-extrabold text-navy-950 border-b border-slate-100 pb-2.5">
                Question Palette ({attemptedCount}/{questions.length} Solved)
              </h3>

              <div className="grid grid-cols-5 gap-2">
                {questions.map((q, idx) => {
                  const isAnswered = !!answers[q.id];
                  const isReview = !!markedReview[q.id];
                  const isCurrent = idx === currentIdx;

                  let btnClass = "bg-slate-100 text-slate-700 border-slate-300";
                  if (isReview) {
                    btnClass = "bg-purple-600 text-white border-purple-700";
                  } else if (isAnswered) {
                    btnClass = "bg-emerald-600 text-white border-emerald-700";
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      className={`h-10 rounded-lg border text-xs font-extrabold transition-all ${btnClass} ${isCurrent ? "ring-2 ring-navy-900 ring-offset-2" : ""
                        }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-1.5 border-t border-slate-100 pt-3 text-[11px] text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-emerald-600 inline-block" />
                  <span>Answered (Save ho gaya)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-purple-600 inline-block" />
                  <span>Marked for Review</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-slate-200 border border-slate-300 inline-block" />
                  <span>Not Answered (Pending)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
