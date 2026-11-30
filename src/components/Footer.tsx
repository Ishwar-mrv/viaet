import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ExternalLink,
} from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-slate-800 bg-navy-950 text-slate-300 no-print"
    >
      <h2 className="sr-only">Footer Directory &amp; Contact</h2>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-white shadow-sm ring-1 ring-white/10">
                <GraduationCap className="h-5 w-5 text-gold-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-extrabold tracking-tight text-white">
                    VI-AET
                  </span>
                  <span className="rounded bg-navy-900 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                    2027
                  </span>
                </div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  VISION IT COMPUTER INSTITUTE
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Inter-School Academic Assessment for Class 5th to 12th. An initiative by Vision IT Computer Institute to recognize and support student talent.
            </p>
          </div>

          {/* Column 2: Online Portals */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">
              Online Portals
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/school-register"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  School Registration
                </Link>
              </li>
              <li>
                <Link
                  href="/school/login"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Coordinator Login
                </Link>
              </li>
              <li>
                <Link
                  href="/student-register"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Student Self-Registration
                </Link>
              </li>
              <li>
                <Link
                  href="/admit-card"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Download Admit Card
                </Link>
              </li>
              <li>
                <Link
                  href="/result"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Check Result &amp; Certificate
                </Link>
              </li>
              <li>
                <Link
                  href="/live-exam"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Live Online CBT Exam
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Examination Links */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">
              Examination
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/#about"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  How Assessment Works
                </Link>
              </li>
              <li>
                <Link
                  href="/#syllabus"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Class 5th–12th Syllabus
                </Link>
              </li>
              <li>
                <Link
                  href="/#dates"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Important Dates (Schedule)
                </Link>
              </li>
              <li>
                <Link
                  href="/#awards"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Awards &amp; Recognition
                </Link>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin/login"
                  className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-amber-400"
                >
                  <span>Team Console</span>
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Helpdesk */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">
              Contact &amp; Helpline
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>VISION IT COMPUTER INSTITUTE, Academic Examination Cell</span>
              </li>
              <li className="flex items-center gap-2.5 text-slate-400">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                <span>+91 99999 99999 (10 AM – 6 PM)</span>
              </li>
              <li className="flex items-center gap-2.5 text-slate-400">
                <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                <span>support@visionitinstitute.in</span>
              </li>
              <li className="pt-1">
                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600/20 border border-emerald-500/30 px-3 py-1.5 text-xs font-medium text-emerald-300 hover:bg-emerald-600/30 transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp Coordinator Desk</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-slate-800/80 pt-6 flex flex-col items-center justify-between gap-3 text-center text-xs text-slate-400 sm:flex-row">
          <p>© 2027 VISION IT COMPUTER INSTITUTE. All Rights Reserved.</p>
          <p>Vision IT Academic Excellence Test (VI-AET 2027)</p>
        </div>
      </div>
    </footer>
  );
}
