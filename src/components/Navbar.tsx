"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  Compass,
  LogOut,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useClinic } from "@/context/ClinicContext";
import { Role } from "@/types/clinic";

const ROLE_LABELS: Record<Role, string> = {
  patient: "Patient",
  receptionist: "Receptionist",
  doctor: "Doctor",
  owner: "Owner Only",
  owner_doctor: "Owner + Doctor",
};

export function Navbar() {
  const { state, startTour, logout, loginAsRole, resetDemoData } = useClinic();
  const pathname = usePathname();
  const router = useRouter();
  const user = state.currentUser;

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/patient", label: "Patient" },
    { href: "/receptionist", label: "Receptionist" },
    { href: "/doctor", label: "Doctor" },
    { href: "/owner", label: "Owner" },
  ];

  return (
    <header className="sticky top-0 z-40">
      {/* Live Editable Offers Banner */}
      {state.settings.offersBannerActive && (
        <div className="bg-gradient-to-r from-slate-900 via-teal-800 to-slate-900 px-4 py-2 text-center text-xs font-medium text-white sm:text-sm">
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
            <span className="live-dot hidden h-2 w-2 shrink-0 rounded-full bg-emerald-400 sm:inline-block" />
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-300" />
            <span className="truncate sm:whitespace-normal">
              {state.settings.offersBannerText}
            </span>
          </div>
        </div>
      )}

      <nav className="border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white shadow-sm">
              <Activity className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <div className="text-sm font-bold text-slate-900 sm:text-base">
                CarePulse Clinic
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                Phase 1 Interactive Demo
              </div>
            </div>
          </Link>

          {/* Center Panel Navigation */}
          <div className="hidden items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 lg:flex">
            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-white text-teal-700 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2">
            {/* Instant Role Switcher */}
            <select
              aria-label="Quick demo role switcher"
              value={user?.role ?? ""}
              onChange={(e) => {
                const r = e.target.value as Role;
                if (!r) return;
                loginAsRole(r);
                const dest: Record<Role, string> = {
                  patient: "/patient",
                  receptionist: "/receptionist",
                  doctor: "/doctor",
                  owner: "/owner",
                  owner_doctor: "/owner",
                };
                router.push(dest[r]);
              }}
              className="max-w-[160px] rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-medium text-slate-700 focus:border-teal-500 focus:outline-none sm:max-w-none sm:px-2.5"
            >
              <option value="">Switch Role...</option>
              <option value="patient">Patient (Aarav)</option>
              <option value="receptionist">Receptionist (Kavya)</option>
              <option value="doctor">Doctor (Dr. Rohan)</option>
              <option value="owner">Owner Only (Siddharth)</option>
              <option value="owner_doctor">Owner + Doctor (Dr. Ananya)</option>
            </select>

            <button
              onClick={() => startTour(0)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-2.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-teal-700 sm:px-3"
            >
              <Compass className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden min-[400px]:inline">Start Guided Tour</span>
              <span className="min-[400px]:hidden">Tour</span>
            </button>

            {user ? (
              <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 sm:gap-2 sm:px-2.5">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                <span className="hidden text-xs font-medium text-slate-700 sm:inline">
                  {ROLE_LABELS[user.role]}
                </span>
                <button
                  onClick={() => {
                    logout();
                    router.push("/");
                  }}
                  title="Sign out"
                  aria-label="Sign out"
                  className="text-slate-400 hover:text-rose-600"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:px-3"
              >
                Login
              </Link>
            )}

            <button
              onClick={resetDemoData}
              title="Reset demo data"
              aria-label="Reset demo data"
              className="rounded-lg border border-slate-200 p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Horizontal Navigation Strip */}
        <div className="flex gap-1 overflow-x-auto border-t border-slate-100 bg-slate-50/90 px-4 py-2 lg:hidden">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-white text-teal-700 shadow-sm ring-1 ring-slate-200"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
