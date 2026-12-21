"use client";

import React from "react";

export function StatusPill({ status }: { status: string }) {
  const styles: Record<string, string> = {
    pending_verification: "bg-amber-50 text-amber-700 border-amber-200",
    waiting: "bg-sky-50 text-sky-700 border-sky-200",
    in_consultation: "bg-teal-50 text-teal-700 border-teal-200",
    completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
    cancelled: "bg-rose-50 text-rose-700 border-rose-200",
    unpaid: "bg-rose-50 text-rose-700 border-rose-200",
    paid: "bg-emerald-50 text-emerald-700 border-emerald-200",
    logged: "bg-amber-50 text-amber-700 border-amber-200",
    connected: "bg-teal-50 text-teal-700 border-teal-200",
    present: "bg-emerald-50 text-emerald-700 border-emerald-200",
    on_leave: "bg-amber-50 text-amber-700 border-amber-200",
    absent: "bg-rose-50 text-rose-700 border-rose-200",
    active: "bg-emerald-50 text-emerald-700 border-emerald-200",
    inactive: "bg-slate-100 text-slate-600 border-slate-200",
    pending: "bg-amber-50 text-amber-700 border-amber-200",
    booked: "bg-emerald-50 text-emerald-700 border-emerald-200",
  };

  const labels: Record<string, string> = {
    pending_verification: "Pending Verification",
    waiting: "Waiting",
    in_consultation: "In Consultation",
    completed: "Completed",
    cancelled: "Cancelled",
    unpaid: "Unpaid",
    paid: "Paid",
    logged: "Logged",
    connected: "Connected",
    present: "Present",
    on_leave: "On Leave",
    absent: "Absent",
    pending: "Pending",
    booked: "Booked",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${
        styles[status] ?? "bg-slate-100 text-slate-700 border-slate-200"
      }`}
    >
      {labels[status] ?? status}
    </span>
  );
}
