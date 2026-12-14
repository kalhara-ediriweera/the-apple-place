"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppGeneralUrl } from "@/lib/format";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppGeneralUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group inline-flex items-center gap-2 pl-4 pr-5 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm shadow-xl shadow-[#25D366]/35 transition-all hover:scale-105 animate-float-slow"
    >
      <MessageCircle className="w-5 h-5 fill-white/20" />
      <span>WhatsApp</span>
    </a>
  );
}
