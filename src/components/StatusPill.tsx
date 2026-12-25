"use client";

import React from "react";

export function StatusPill({ status }: { status: string }) {
  const styles: Record<string, string> = {
    pending_verification: "bg-[#FFF7ED] text-[#C2410C] border-[#FED7AA]",
    waiting: "bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]",
    in_consultation: "bg-[#EFF6FF] text-[#1E40AF] border-[#BFDBFE]",
    completed: "bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]",
    cancelled: "bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]",
    unpaid: "bg-[#FFF7ED] text-[#C2410C] border-[#FED7AA]",
    paid: "bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]",
    logged: "bg-[#FEE2E2] text-[#991B1B] border-[#FECACA]",
    connected: "bg-[#EFF6FF] text-[#1E40AF] border-[#BFDBFE]",
    present: "bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]",
    on_leave: "bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]",
    absent: "bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]",
    referred: "bg-[#F5F3FF] text-[#6D28D9] border-[#DDD6FE]",
    pending: "bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]",
    booked: "bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]",
    confirmed: "bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]",
  };

  const labels: Record<string, string> = {
    pending_verification: "Payment Pending",
    waiting: "Waiting",
    in_consultation: "In Consultation",
    completed: "Completed",
    cancelled: "Cancelled",
    unpaid: "Pending",
    paid: "Paid",
    logged: "Logged",
    connected: "Connected",
    present: "On Duty",
    on_leave: "On Leave",
    absent: "Absent",
    referred: "Referred",
    pending: "Pending",
    booked: "Booked",
    confirmed: "Confirmed",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${
        styles[status] ?? "bg-[#F1F5F9] text-[#334155] border-[#E2E8F0]"
      }`}
    >
      {labels[status] ?? status}
    </span>
  );
}
