"use client";

import React from "react";
import { CheckCircle2, X } from "lucide-react";
import { useClinic } from "@/context/ClinicContext";

export function Toast() {
  const { toast, clearToast } = useClinic();
  if (!toast) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[70] flex items-center gap-3 rounded-xl border border-teal-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 shadow-lg">
      <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" />
      <span>{toast}</span>
      <button
        onClick={clearToast}
        className="rounded-md p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
        aria-label="Close notification"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
