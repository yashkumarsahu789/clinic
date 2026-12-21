"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Crown,
  Lock,
  Stethoscope,
  UserCog,
} from "lucide-react";
import { useClinic } from "@/context/ClinicContext";
import { Role } from "@/types/clinic";

const STAFF_OPTIONS: {
  role: Exclude<Role, "patient">;
  title: string;
  code: string;
  name: string;
  desc: string;
  dest: string;
  icon: React.ReactNode;
}[] = [
  {
    role: "receptionist",
    title: "Receptionist",
    code: "REC-01",
    name: "Kavya Rao",
    desc: "Walk-in form, online verification, Member Referral ₹0 & UPI/Cash confirmation.",
    dest: "/receptionist",
    icon: <UserCog className="h-5 w-5 text-sky-600" />,
  },
  {
    role: "doctor",
    title: "Doctor",
    code: "DOC-02",
    name: "Dr. Rohan Kulkarni",
    desc: "Live queue, carried-over session history, Assume Time & retail medicine selection.",
    dest: "/doctor",
    icon: <Stethoscope className="h-5 w-5 text-teal-600" />,
  },
  {
    role: "owner",
    title: "Owner Only",
    code: "OWN-01",
    name: "Siddharth Mehta",
    desc: "Live clinic overview, staff ID control, attendance, salaries & medicine inventory.",
    dest: "/owner",
    icon: <Crown className="h-5 w-5 text-amber-600" />,
  },
  {
    role: "owner_doctor",
    title: "Owner + Doctor",
    code: "DOC-01",
    name: "Dr. Ananya Mehta",
    desc: "Full Owner access plus instant switcher to Doctor consultation panel.",
    dest: "/owner",
    icon: <Crown className="h-5 w-5 text-indigo-600" />,
  },
];

export default function StaffLoginPage() {
  const { loginAsRole } = useClinic();
  const router = useRouter();
  const [selectedRole, setSelectedRole] =
    useState<Exclude<Role, "patient">>("receptionist");
  const [staffId, setStaffId] = useState("REC-01");
  const [pin, setPin] = useState("2026");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const opt = STAFF_OPTIONS.find((s) => s.role === selectedRole)!;
    loginAsRole(selectedRole);
    router.push(opt.dest);
  };

  return (
    <div id="tour-login-arch" className="mx-auto max-w-4xl space-y-6 py-4">
      <div className="text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
          <Lock className="h-5 w-5" />
        </span>
        <h1 className="mt-3 text-2xl font-bold text-slate-900">
          Owner-Controlled Staff Login
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Separate from Patient self-signup. Staff IDs are issued & toggled by
          the Clinic Owner only.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Demo Quick Login Role Cards */}
        <div className="space-y-3 lg:col-span-7">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Instant Demo Quick Login (4 Staff Roles)
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {STAFF_OPTIONS.map((opt) => (
              <button
                key={opt.role}
                onClick={() => {
                  setSelectedRole(opt.role);
                  setStaffId(opt.code);
                  loginAsRole(opt.role);
                  router.push(opt.dest);
                }}
                className={`flex flex-col rounded-2xl border bg-white p-4 text-left shadow-sm transition hover:border-teal-500 hover:shadow-md ${
                  selectedRole === opt.role
                    ? "border-teal-500 ring-1 ring-teal-500"
                    : "border-slate-200"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-xl bg-slate-50 p-2">{opt.icon}</span>
                  <span className="font-mono text-[11px] font-semibold text-slate-500">
                    {opt.code}
                  </span>
                </div>
                <h3 className="mt-3 text-sm font-bold text-slate-900">
                  {opt.title}
                </h3>
                <p className="text-xs font-medium text-teal-700">{opt.name}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                  {opt.desc}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Manual Login Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5"
        >
          <h2 className="text-sm font-bold text-slate-900">
            Sign in with Staff ID
          </h2>
          <div>
            <label className="text-xs font-semibold text-slate-700">Role</label>
            <select
              value={selectedRole}
              onChange={(e) => {
                const r = e.target.value as Exclude<Role, "patient">;
                setSelectedRole(r);
                const found = STAFF_OPTIONS.find((s) => s.role === r);
                if (found) setStaffId(found.code);
              }}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
            >
              {STAFF_OPTIONS.map((o) => (
                <option key={o.role} value={o.role}>
                  {o.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">
              Staff ID
            </label>
            <input
              value={staffId}
              onChange={(e) => setStaffId(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-mono text-sm focus:border-teal-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">
              PIN / Password (Demo)
            </label>
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Enter Staff Portal
            <ArrowRight className="h-4 w-4" />
          </button>
          <p className="text-center text-xs text-slate-500">
            Looking for patient booking?{" "}
            <Link
              href="/login"
              className="font-semibold text-teal-700 hover:underline"
            >
              Patient Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
