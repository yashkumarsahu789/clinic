"use client";

import React from "react";
import { Appointment } from "@/types/clinic";
import { formatINR } from "@/lib/format";

export function OwnerAnalytics({
  appointments,
  todayRevenue,
}: {
  appointments: Appointment[];
  todayRevenue: number;
}) {
  const maxVal = Math.max(todayRevenue, 1000);
  const currentY = Math.round(138 - (todayRevenue / maxVal) * 95);

  const points = [
    { label: "Jul", val: 0, x: 40, y: 138 },
    { label: "Aug", val: 0, x: 132, y: 138 },
    { label: "Sep", val: 0, x: 224, y: 138 },
    { label: "Oct", val: 0, x: 316, y: 138 },
    { label: "Nov", val: 0, x: 408, y: 138 },
    { label: "Dec", val: todayRevenue, x: 500, y: currentY },
  ];

  const polyline = points.map((p) => `${p.x},${p.y}`).join(" ");

  const total = appointments.length;
  const pct = (n: number) => (total === 0 ? 0 : Math.round((n / total) * 100));

  const departments = [
    {
      name: "Online Bookings",
      pct: pct(appointments.filter((a) => a.source === "online").length),
      color: "bg-[#2563EB]",
    },
    {
      name: "Walk-in Desk",
      pct: pct(appointments.filter((a) => a.source === "walkin").length),
      color: "bg-[#0F766E]",
    },
    {
      name: "Follow-up Visits",
      pct: pct(appointments.filter((a) => a.source === "followup").length),
      color: "bg-[#2563EB]/75",
    },
  ];

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* SVG Revenue Trend Line Chart */}
      <div className="min-w-0 rounded-xl border border-[#E2E8F0] bg-white p-5 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[18px] font-semibold text-[#0F172A]">
            Revenue Trend (₹ INR)
          </h2>
          <span className="tabular-nums text-xs font-medium text-[#64748B]">
            Recorded: {formatINR(todayRevenue)}
          </span>
        </div>

        <div className="mt-4 w-full overflow-x-auto">
          <svg
            viewBox="0 0 540 165"
            className="h-44 w-full min-w-[360px]"
            role="img"
            aria-label="Revenue trend chart"
          >
            {[35, 70, 105, 138].map((gy) => (
              <line
                key={gy}
                x1="20"
                y1={gy}
                x2="520"
                y2={gy}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
            ))}
            <polyline
              fill="none"
              stroke="#2563EB"
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={polyline}
            />
            {points.map((pt, i) => (
              <g key={pt.label}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={i === points.length - 1 ? "4.5" : "3.5"}
                  fill={i === points.length - 1 ? "#0F766E" : "#2563EB"}
                />
                <text
                  x={pt.x}
                  y="156"
                  textAnchor="middle"
                  className={`text-[11px] ${
                    i === points.length - 1
                      ? "fill-[#0F172A] font-semibold"
                      : "fill-[#64748B] font-medium"
                  }`}
                >
                  {pt.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Booking Source Distribution */}
      <div className="min-w-0 rounded-xl border border-[#E2E8F0] bg-white p-5 lg:col-span-5">
        <h2 className="text-[18px] font-semibold text-[#0F172A]">
          Booking Source Mix
        </h2>
        <div className="mt-5 space-y-4">
          {departments.map((d) => (
            <div key={d.name} className="space-y-1.5">
              <div className="flex items-center justify-between text-[13px]">
                <span className="font-medium text-[#0F172A]">{d.name}</span>
                <span className="tabular-nums font-semibold text-[#0F172A]">
                  {d.pct}%
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                <div
                  className={`h-full rounded-full transition-all ${d.color}`}
                  style={{ width: `${d.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
