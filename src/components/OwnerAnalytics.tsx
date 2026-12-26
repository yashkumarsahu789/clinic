"use client";

import React from "react";
import { Appointment } from "@/types/clinic";

export function OwnerAnalytics({
  todayRevenue,
}: {
  appointments: Appointment[];
  todayRevenue: number;
}) {
  // Exact Stitch Revenue Trend curve (Jul - Dec 2026)
  const points = [
    { label: "Jul", val: 920000, x: 40, y: 122 },
    { label: "Aug", val: 1040000, x: 132, y: 104 },
    { label: "Sep", val: 1180000, x: 224, y: 88 },
    { label: "Oct", val: 1140000, x: 316, y: 95 },
    { label: "Nov", val: 1358000, x: 408, y: 62 },
    { label: "Dec", val: 1482500 + todayRevenue, x: 500, y: 38 },
  ];

  const polyline = points.map((p) => `${p.x},${p.y}`).join(" ");

  const departments = [
    { name: "General Medicine", pct: 42, color: "bg-[#2563EB]" },
    { name: "Cardiology", pct: 24, color: "bg-[#0F766E]" },
    { name: "Pediatrics", pct: 20, color: "bg-[#2563EB]/75" },
    { name: "Orthopedics", pct: 14, color: "bg-[#0F766E]/75" },
  ];

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* SVG Revenue Trend Line Chart */}
      <div className="min-w-0 rounded-xl border border-[#E2E8F0] bg-white p-5 lg:col-span-7">
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-semibold text-[#0F172A]">
            Revenue Trend (₹ INR)
          </h2>
          <span className="text-xs font-medium text-[#64748B]">
            Jul – Dec 2026
          </span>
        </div>

        <div className="mt-4 w-full overflow-x-auto">
          <svg
            viewBox="0 0 540 165"
            className="h-44 w-full min-w-[360px]"
            role="img"
            aria-label="Revenue trend chart from July to December 2026"
          >
            {/* Subtle horizontal gridlines */}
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

      {/* Department Distribution */}
      <div className="min-w-0 rounded-xl border border-[#E2E8F0] bg-white p-5 lg:col-span-5">
        <h2 className="text-[18px] font-semibold text-[#0F172A]">
          Department Distribution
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
                  className={`h-full rounded-full ${d.color}`}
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
