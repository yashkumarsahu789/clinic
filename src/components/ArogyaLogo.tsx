"use client";

import React from "react";
import Link from "next/link";
import { Plus, Shield } from "lucide-react";

export function ArogyaLogo({
  subtitle = "Multispeciality Clinic",
  variant = "blue",
  href = "/",
}: {
  subtitle?: string;
  variant?: "blue" | "teal";
  href?: string;
}) {
  return (
    <Link href={href} className="flex shrink-0 items-center gap-2.5">
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-lg text-white ${
          variant === "teal" ? "bg-[#0F766E]" : "bg-[#2563EB]"
        }`}
      >
        {variant === "teal" ? (
          <Shield className="h-5 w-5" />
        ) : (
          <span className="flex h-5 w-5 items-center justify-center rounded-sm border-2 border-white">
            <Plus className="h-3.5 w-3.5 stroke-[3]" />
          </span>
        )}
      </span>
      <div className="leading-tight">
        <div className="text-[15px] font-bold tracking-tight text-[#0F172A]">
          {variant === "teal" ? "ArogyaCare Staff" : "ArogyaCare"}
        </div>
        {subtitle && (
          <div className="text-[11px] font-medium text-[#64748B]">
            {subtitle}
          </div>
        )}
      </div>
    </Link>
  );
}
