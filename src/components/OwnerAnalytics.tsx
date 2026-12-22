"use client";

import React from "react";
import { BarChart3, TrendingUp } from "lucide-react";
import { Appointment } from "@/types/clinic";
import { formatINR } from "@/lib/format";

export function OwnerAnalytics({
  appointments,
  todayRevenue,
}: {
  appointments: Appointment[];
  todayRevenue: number;
}) {
  // 7-day trend combining realistic demo history with LIVE todayRevenue
  const days = [
    { label: "Mon", value: 4850 },
    { label: "Tue", value: 6200 },
    { label: "Wed", value: 5400 },
    { label: "Thu", value: 7900 },
    { label: "Fri", value: 6850 },
    { label: "Sat", value: 9400 },
    { label: "Today", value: Math.max(todayRevenue, 1250), isLive: true },
  ];

  const maxVal = Math.max(...days.map((d) => d.value), 1);

  const total = Math.max(appointments.length, 1);
  const onlineCount = appointments.filter((a) => a.source === "online").length;
  const walkinCount = appointments.filter((a) => a.source === "walkin").length;
  const followupCount = appointments.filter((a) => a.source === "followup").length;

  const sources = [
    {
      label: "Online Bookings",
      count: onlineCount,
      pct: Math.round((onlineCount / total) * 100),
      color: "bg-teal-600",
    },
    {
      label: "Walk-in Desk",
      count: walkinCount,
      pct: Math.round((walkinCount / total) * 100),
      color: "bg-sky-500",
    },
    {
      label: "Follow-up Visits",
      count: followupCount,
      pct: Math.round((followupCount / total) * 100),
      color: "bg-indigo-500",
    },
  ];

  const weeklyTotal = days.reduce((s, d) => s + d.value, 0);

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* 7-Day Revenue Chart */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <TrendingUp className="h-4 w-4 text-teal-600" />
              7-Day Clinic Revenue Trend
            </h2>
            <p className="text-xs text-slate-500">
              Weekly demo total:{" "}
              <strong className="text-slate-900">{formatINR(weeklyTotal)}</strong>
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
            <span className="live-dot h-2 w-2 rounded-full bg-emerald-500" />
            Live Synced
          </span>
        </div>

        <div className="mt-6 flex h-44 items-end gap-2 sm:gap-4">
          {days.map((d) => {
            const heightPct = Math.max(12, Math.round((d.value / maxVal) * 100));
            return (
              <div
                key={d.label}
                className="group flex flex-1 flex-col items-center justify-end gap-2"
              >
                <div className="relative flex w-full flex-col items-center">
                  <span className="mb-1 text-[10px] font-semibold text-slate-500 opacity-0 transition group-hover:opacity-100 sm:text-[11px]">
                    {formatINR(d.value)}
                  </span>
                  <div
                    style={{ height: `${heightPct * 1.2}px` }}
                    className={`w-full max-w-[44px] rounded-t-xl transition-all duration-300 ${
                      d.isLive
                        ? "bg-gradient-to-t from-teal-700 to-teal-400 shadow-md shadow-teal-500/20"
                        : "bg-slate-200 group-hover:bg-teal-200"
                    }`}
                  />
                </div>
                <span
                  className={`text-[11px] font-semibold ${
                    d.isLive ? "text-teal-700" : "text-slate-500"
                  }`}
                >
                  {d.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Patient Acquisition / Booking Source Breakdown */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
        <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
          <BarChart3 className="h-4 w-4 text-teal-600" />
          Booking Source Mix
        </h2>
        <p className="text-xs text-slate-500">
          Calculated live from {appointments.length} today&apos;s appointments.
        </p>

        <div className="mt-5 space-y-4">
          {sources.map((src) => (
            <div key={src.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">
                  {src.label}
                </span>
                <span className="font-mono font-bold text-slate-900">
                  {src.count} ({src.pct}%)
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${src.color}`}
                  style={{ width: `${Math.max(4, src.pct)}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3.5 text-xs">
          <div>
            <div className="text-slate-500">Avg. Wait Savings</div>
            <div className="mt-0.5 text-lg font-extrabold text-teal-700">
              38%
            </div>
          </div>
          <div>
            <div className="text-slate-500">Digital Receipts</div>
            <div className="mt-0.5 text-lg font-extrabold text-slate-900">
              100%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
