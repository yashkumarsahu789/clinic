"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Sparkles, UserCheck } from "lucide-react";
import { useClinic } from "@/context/ClinicContext";

export default function PatientLoginPage() {
  const { state, loginAsRole } = useClinic();
  const router = useRouter();
  const [phone, setPhone] = useState("+91 98111 22334");
  const [otp, setOtp] = useState("123456");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAsRole("patient", { patientId: "pat-1" });
    router.push("/patient");
  };

  return (
    <div className="mx-auto max-w-md space-y-6 py-6">
      <div className="text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-sm">
          <UserCheck className="h-6 w-6" />
        </span>
        <h1 className="mt-3 text-2xl font-bold text-slate-900">
          Patient Login
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Track live Queue #, Assume Time, bills & visit history.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div>
          <label className="text-xs font-semibold text-slate-700">
            Mobile Number / Email
          </label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-700">
            OTP / Password (Demo)
          </label>
          <input
            type="password"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
        >
          Sign In to Patient Panel
          <ArrowRight className="h-4 w-4" />
        </button>

        <div className="border-t border-slate-100 pt-4">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Sparkles className="h-3.5 w-3.5 text-teal-600" />
            Demo Quick Login
          </p>
          <div className="grid gap-2">
            {state.patients.slice(0, 2).map((p) => (
              <button
                type="button"
                key={p.id}
                onClick={() => {
                  loginAsRole("patient", { patientId: p.id });
                  router.push("/patient");
                }}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-left text-xs hover:border-teal-400 hover:bg-teal-50"
              >
                <span className="font-semibold text-slate-800">{p.name}</span>
                <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-medium text-teal-700 ring-1 ring-slate-200">
                  {p.plan === "paid" ? "Paid Member" : "Free Plan"}
                </span>
              </button>
            ))}
          </div>
        </div>
      </form>

      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>
          New patient?{" "}
          <Link
            href="/signup"
            className="font-semibold text-teal-700 hover:underline"
          >
            Create Account
          </Link>
        </span>
        <Link
          href="/staff-login"
          className="font-medium text-slate-600 hover:text-teal-700"
        >
          Staff Login →
        </Link>
      </div>
    </div>
  );
}
