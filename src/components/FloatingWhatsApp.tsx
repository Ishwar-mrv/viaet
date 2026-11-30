"use client";

import React from "react";
import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  const whatsappNumber = "919999999999"; // Vision IT official helpline
  const defaultMessage = encodeURIComponent(
    "Namaste Vision IT Team! Mujhe VI-AET 2027 (Vision IT Academic Excellence Test) ke bare me jankari chahiye."
  );

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 no-print">
      <a
        href={`https://wa.me/${whatsappNumber}?text=${defaultMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Helpline WhatsApp"
        className="group flex items-center gap-2 rounded-full bg-emerald-700 px-4 py-3 text-white shadow-lg transition-colors duration-300 hover:bg-emerald-800 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
      >
        <MessageCircle className="h-6 w-6 fill-current text-white transition-transform group-hover:scale-110" />
        <span className="hidden sm:inline-block text-sm font-semibold tracking-wide">
          Helpline WhatsApp
        </span>
      </a>
    </div>
  );
}
