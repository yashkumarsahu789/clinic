"use client";

import React from "react";
import { QrCode } from "lucide-react";
import { formatINR } from "@/lib/format";

export function DemoUpiQr({
  upiId,
  payeeName,
  amount,
}: {
  upiId: string;
  payeeName: string;
  amount: number;
}) {
  // Deterministic visual QR matrix for Phase 1 frontend demo
  const pattern = [
    1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1,
    1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1,
    1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1,
    1, 0, 0, 0, 1, 0, 1, 1, 0, 0, 1,
    1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1,
    0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0,
    1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1,
    0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0,
    1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 1,
    1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0,
    1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1,
  ];

  return (
    <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
      <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-teal-700">
        <QrCode className="h-3.5 w-3.5" />
        Demo UPI QR Scanner
      </div>
      <div className="grid grid-cols-11 gap-1 rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
        {pattern.map((bit, idx) => (
          <div
            key={idx}
            className={`h-2.5 w-2.5 rounded-[1px] ${
              bit ? "bg-slate-900" : "bg-transparent"
            }`}
          />
        ))}
      </div>
      <p className="mt-3 text-sm font-semibold text-slate-900">
        Pay {formatINR(amount)} to {payeeName}
      </p>
      <p className="font-mono text-xs text-slate-500">{upiId}</p>
      <p className="mt-1 text-[11px] text-amber-700">
        Phase 1 demo — no real money charged
      </p>
    </div>
  );
}
