"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  Lock,
  LogIn,
  ShieldCheck,
  Stethoscope,
  UserCog,
} from "lucide-react";
import { useClinic } from "@/context/ClinicContext";
import { ArogyaLogo } from "@/components/ArogyaLogo";
import { Role } from "@/types/clinic";

type StaffTab = "receptionist" | "doctor" | "owner";

const STAFF_META: Record<
  StaffTab,
  {
    label: string;
    placeholder: string;
    code: string;
    dest: string;
    role: Role;
  }
> = {
  receptionist: {
    label: "Receptionist",
    placeholder: "e.g. STF-REC-04",
    code: "STF-REC-04",
    dest: "/receptionist",
    role: "receptionist",
  },
  doctor: {
    label: "Doctor",
    placeholder: "e.g. STF-DOC-12",
    code: "STF-DOC-12",
    dest: "/doctor",
    role: "doctor",
  },
  owner: {
    label: "Owner",
    placeholder: "e.g. STF-OWN-01",
    code: "STF-OWN-01",
    dest: "/owner",
    role: "owner_doctor",
  },
};

export default function StaffLoginPage() {
  const { state, loginAsRole, showToast } = useClinic();
  const router = useRouter();
  const [roleTab, setRoleTab] = useState<StaffTab>("receptionist");
  const [staffId, setStaffId] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const meta = STAFF_META[roleTab];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const code = staffId.trim().toUpperCase();
    if (code) {
      const matched = state.staff.find(
        (s) => s.staffCode.toUpperCase() === code
      );
      if (matched && !matched.active) {
        setErrorMsg(
          `Access suspended: ${matched.name} (${matched.staffCode}) is currently deactivated by the Clinic Owner.`
        );
        return;
      }
    }
    loginAsRole(meta.role);
    showToast(`Signed in as ${meta.label}`);
    router.push(meta.dest);
  };

  return (
    <div
      id="tour-login-arch"
      className="min-h-screen bg-[#F8FAFC]"
    >
      <header className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <ArogyaLogo
            variant="teal"
            subtitle="Clinical & Operations Portal"
          />
          <Link
            href="/"
            className="rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
          >
            Back to Clinic Home
          </Link>
        </div>
      </header>

      <main className="mx-auto flex max-w-md flex-col items-center px-4 py-12 sm:py-20">
        <div className="w-full rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-7">
          <div className="flex items-center gap-2 rounded-lg border border-[#99F6E4] bg-[#F0FDFA] px-3 py-2 text-xs font-medium text-[#115E59]">
            <Lock className="h-3.5 w-3.5 shrink-0" />
            Authorized clinic personnel only.
          </div>

          <h1 className="mt-5 text-[24px] font-bold text-[#0F172A]">
            Staff Sign In
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
            Select your role and authenticate with your clinic credentials.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="text-xs font-semibold text-[#0F172A]">
                Access Role
              </label>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {(
                  [
                    {
                      id: "receptionist",
                      label: "Receptionist",
                      icon: <UserCog className="h-3.5 w-3.5" />,
                    },
                    {
                      id: "doctor",
                      label: "Doctor",
                      icon: <Stethoscope className="h-3.5 w-3.5" />,
                    },
                    {
                      id: "owner",
                      label: "Owner",
                      icon: <ShieldCheck className="h-3.5 w-3.5" />,
                    },
                  ] as const
                ).map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      setRoleTab(r.id);
                      setStaffId(STAFF_META[r.id].code);
                    }}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border py-2 text-xs font-semibold transition ${
                      roleTab === r.id
                        ? "border-[#2563EB] bg-[#EFF6FF] text-[#1E40AF]"
                        : "border-[#E2E8F0] bg-white text-[#64748B] hover:bg-[#F8FAFC]"
                    }`}
                  >
                    {r.icon}
                    <span>{r.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#0F172A]">
                Staff ID or Registered Mobile
              </label>
              <input
                value={staffId}
                onChange={(e) => setStaffId(e.target.value)}
                placeholder={meta.placeholder}
                className="mt-1 w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs">
                <label className="font-semibold text-[#0F172A]">Password</label>
                <button
                  type="button"
                  onClick={() =>
                    showToast("Enter your Staff ID and click Login to continue.")
                  }
                  className="font-semibold text-[#2563EB] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative mt-1">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 pr-10 text-sm focus:border-[#2563EB] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-3 text-[#64748B] hover:text-[#0F172A]"
                >
                  {showPw ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {errorMsg && (
              <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-xs font-medium text-[#B91C1C]">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF]"
            >
              <LogIn className="h-4 w-4" />
              Login as {meta.label}
            </button>

            <div className="flex items-center justify-between border-t border-[#F1F5F9] pt-4 text-[11px] text-[#64748B]">
              <span>Session encrypted (TLS 1.3)</span>
              <Link
                href="/login"
                className="font-semibold text-[#2563EB] hover:underline"
              >
                Patient Login →
              </Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
