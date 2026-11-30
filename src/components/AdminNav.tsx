"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { School, Hash, Award, LogOut, ShieldCheck } from "lucide-react";

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  };

  const links = [
    { name: "School Approvals", href: "/admin/schools", icon: School },
    { name: "Roll Numbers", href: "/admin/roll-numbers", icon: Hash },
    { name: "Results & Merit", href: "/admin/results", icon: Award },
  ];

  return (
    <div className="bg-navy-950 text-white border-b border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-amber-400" />
            <span className="text-sm font-extrabold tracking-wide">
              VISION IT COMPUTER INSTITUTE TEAM CONSOLE
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {links.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                    isActive
                      ? "bg-amber-500 text-navy-950"
                      : "bg-navy-900 text-slate-300 hover:bg-navy-800 hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-transparent px-3 py-1.5 text-xs font-bold text-slate-300 hover:bg-red-950/60 hover:text-red-300 hover:border-red-800 transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
