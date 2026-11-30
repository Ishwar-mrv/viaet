"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  GraduationCap,
  School,
  LogIn,
  UserCheck,
  FileText,
  Award,
  ChevronDown,
  Monitor,
  BookOpen,
} from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [studentDropdownOpen, setStudentDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/#about" },
    { name: "Dates", href: "/#dates" },
    { name: "Syllabus", href: "/syllabus" },
    { name: "Awards", href: "/#awards" },
    { name: "Contact", href: "/#contact" },
  ];

  // Close dropdown when clicked outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setStudentDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-md supports-[backdrop-filter]:bg-white/80 no-print">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand & Identity */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-950 text-white shadow-sm ring-1 ring-slate-900/10 transition-transform group-hover:scale-105">
            <GraduationCap className="h-5 w-5 text-gold-400" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-base font-extrabold tracking-tight text-navy-950">
                VI-AET
              </span>
              <span className="rounded-md bg-navy-950 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                2027
              </span>
            </div>
            <span className="text-[10px] font-semibold text-slate-500">
              VISION IT COMPUTER INSTITUTE
            </span>
          </div>
        </Link>

        {/* Center Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-xs font-semibold text-slate-600 transition-colors hover:text-navy-950"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Action Group */}
        <div className="hidden items-center gap-3 lg:flex">
          {/* Student Corner Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setStudentDropdownOpen(true)}
            onMouseLeave={() => setStudentDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setStudentDropdownOpen(!studentDropdownOpen)}
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-navy-950"
            >
              <UserCheck className="h-4 w-4 text-slate-500" />
              <span>Student Corner</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ${studentDropdownOpen ? "rotate-180 text-navy-950" : ""
                  }`}
              />
            </button>

            {/* Dropdown Menu */}
            {studentDropdownOpen && (
              <div className="absolute right-0 top-full pt-1.5">
                <div className="w-52 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg ring-1 ring-black/5 animate-in fade-in slide-in-from-top-1 duration-150">
                  <Link
                    href="/admit-card"
                    onClick={() => setStudentDropdownOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-navy-950"
                  >
                    <FileText className="h-4 w-4 text-slate-400" />
                    <span>Download Admit Card</span>
                  </Link>

                  <Link
                    href="/result"
                    onClick={() => setStudentDropdownOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-navy-950"
                  >
                    <Award className="h-4 w-4 text-slate-400" />
                    <span>Check Result</span>
                  </Link>

                  <Link
                    href="/student-register"
                    onClick={() => setStudentDropdownOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-navy-950"
                  >
                    <UserCheck className="h-4 w-4 text-slate-400" />
                    <span>Self-Registration</span>
                  </Link>

                  <Link
                    href="/live-exam"
                    onClick={() => setStudentDropdownOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-navy-950"
                  >
                    <Monitor className="h-4 w-4 text-slate-400" />
                    <span>Online Exam CBT</span>
                  </Link>

                  <Link
                    href="/syllabus"
                    onClick={() => setStudentDropdownOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-navy-950 border-t border-slate-100 mt-1 pt-2"
                  >
                    <BookOpen className="h-4 w-4 text-blue-600" />
                    <span>Class 5th–12th Syllabus</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Divider */}
          <div className="h-5 w-px bg-slate-200" />

          {/* School Login */}
          <Link
            href="/school/login"
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-navy-950"
          >
            <LogIn className="h-3.5 w-3.5 text-slate-500" />
            <span>School Login</span>
          </Link>

          {/* Register School (Primary CTA) */}
          <Link
            href="/school-register"
            className="flex items-center gap-1.5 rounded-lg bg-navy-950 px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-navy-800 hover:shadow"
          >
            <School className="h-3.5 w-3.5 text-gold-400" />
            <span>Register School</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/school-register"
            className="rounded-lg bg-navy-950 px-3 py-1.5 text-xs font-bold text-white"
          >
            Register
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-slate-200 bg-white px-4 pb-6 pt-3 lg:hidden">
          {/* Top Quick Actions */}
          <div className="grid grid-cols-2 gap-2 pb-4 border-b border-slate-100">
            <Link
              href="/school-register"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-navy-950 p-3 text-xs font-bold text-white shadow-sm"
            >
              <School className="h-4 w-4 text-gold-400" />
              Register School
            </Link>

            <Link
              href="/school/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-bold text-slate-800"
            >
              <LogIn className="h-4 w-4 text-navy-900" />
              School Login
            </Link>
          </div>

          {/* Student Services Section */}
          <div className="py-4 border-b border-slate-100">
            <p className="px-1 mb-2 text-xs font-semibold text-slate-400">
              Student Corner
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/admit-card"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/70 p-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
              >
                <FileText className="h-4 w-4 text-slate-500" />
                Admit Card
              </Link>

              <Link
                href="/result"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/70 p-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
              >
                <Award className="h-4 w-4 text-slate-500" />
                Check Result
              </Link>

              <Link
                href="/student-register"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/70 p-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
              >
                <UserCheck className="h-4 w-4 text-slate-500" />
                Self Register
              </Link>

              <Link
                href="/live-exam"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/70 p-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
              >
                <Monitor className="h-4 w-4 text-slate-500" />
                Online CBT
              </Link>

              <Link
                href="/syllabus"
                onClick={() => setMobileMenuOpen(false)}
                className="col-span-2 flex items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50/70 p-2.5 text-xs font-semibold text-blue-900 hover:bg-blue-100"
              >
                <BookOpen className="h-4 w-4 text-blue-700" />
                <span>Class 5th–12th Complete Syllabus</span>
              </Link>
            </div>
          </div>

          {/* Page Links */}
          <div className="pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-xs font-semibold text-slate-700 hover:text-navy-950"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/admin/login"
              onClick={() => setMobileMenuOpen(false)}
              className="block pt-2 text-[11px] font-medium text-slate-400 hover:text-slate-600 border-t border-slate-100 mt-2"
            >
              Institute Team Portal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
