"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Phone,
  PlusSquare,
  Siren,
} from "lucide-react";
import { useClinic } from "@/context/ClinicContext";

type FlowState =
  | "initiation"
  | "confirmation"
  | "connecting"
  | "connected"
  | "failed"
  | "alternative";

const STEPS: { id: FlowState; label: string }[] = [
  { id: "initiation", label: "1. Initiation" },
  { id: "confirmation", label: "2. Confirmation" },
  { id: "connecting", label: "3. Connecting" },
  { id: "connected", label: "4. Connected" },
  { id: "failed", label: "5. Failed" },
  { id: "alternative", label: "6. Alternative" },
];

export default function EmergencyPage() {
  const { state, logEmergencyCall } = useClinic();
  const [flow, setFlow] = useState<FlowState>("confirmation");
  const [note, setNote] = useState("");

  const patient =
    state.patients.find((p) => p.id === state.currentUser?.patientId) ??
    state.patients[0];

  const handleDispatch = () => {
    setFlow("connecting");
    logEmergencyCall({
      callerName: patient.name,
      phone: patient.phone,
      reason: note || "Immediate Emergency Triage Assistance",
      assignedDoctorId: state.doctors[0].id,
    });
    setTimeout(() => setFlow("connected"), 1200);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Red Emergency Protocol Top Bar */}
      <header className="bg-[#DC2626] text-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Siren className="h-5 w-5 shrink-0" />
            <div className="leading-tight">
              <div className="text-sm font-bold sm:text-base">
                ArogyaCare Emergency Protocol
              </div>
              <div className="text-[11px] text-red-100">
                24/7 Clinical Triage &amp; Dispatch
              </div>
            </div>
          </div>
          <Link
            href="/"
            className="rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-red-50"
          >
            Exit to Home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-5 px-4 py-8 pb-24 sm:px-6">
        {/* 6-State Flow Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-xs">
          <span className="font-medium text-[#64748B]">
            Emergency Flow State:
          </span>
          {STEPS.map((s) => (
            <button
              key={s.id}
              onClick={() => setFlow(s.id)}
              className={`rounded-md px-2.5 py-1 font-semibold transition ${
                flow === s.id
                  ? "bg-[#FEE2E2] text-[#991B1B]"
                  : "text-[#64748B] hover:bg-[#F1F5F9]"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Case Metadata Strip */}
        <div className="grid grid-cols-2 gap-4 rounded-xl border border-[#E2E8F0] bg-white p-4 text-xs sm:grid-cols-4">
          <div>
            <div className="text-[#64748B]">Emergency Case ID</div>
            <div className="mt-1 font-mono font-bold text-[#0F172A]">
              EMG-2026-0419
            </div>
          </div>
          <div>
            <div className="text-[#64748B]">Patient (Authorized)</div>
            <div className="mt-1 font-bold text-[#0F172A]">
              {patient.name} (PT-10482)
            </div>
          </div>
          <div>
            <div className="text-[#64748B]">Timestamp</div>
            <div className="mt-1 tabular-nums font-bold text-[#0F172A]">
              25/12/2026 11:42
            </div>
          </div>
          <div>
            <div className="text-[#64748B]">Assigned Triage Staff</div>
            <div className="mt-1 font-bold text-[#0F172A]">
              Nurse Rekha (Triage)
            </div>
          </div>
        </div>

        {/* Main Triage Card */}
        <div className="rounded-2xl border-2 border-[#FCA5A5] bg-white p-6 sm:p-8">
          <div className="flex items-start gap-2.5 rounded-lg border border-[#FECACA] bg-[#FEF2F2] p-3.5 text-xs font-medium text-[#991B1B]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              For life-threatening emergencies, contact local emergency services
              immediately. Do not wait for an online response.
            </span>
          </div>

          {flow === "connecting" ? (
            <div className="flex flex-col items-center py-10 text-center">
              <Loader2 className="h-10 w-10 animate-spin text-[#DC2626]" />
              <h1 className="mt-4 text-xl font-bold text-[#0F172A]">
                Connecting to On-Duty Emergency Doctor...
              </h1>
              <p className="mt-1 text-sm text-[#64748B]">
                Dispatching alert to {state.settings.emergencyPhone}
              </p>
            </div>
          ) : flow === "connected" ? (
            <div className="flex flex-col items-center py-8 text-center">
              <CheckCircle2 className="h-12 w-12 text-[#16A34A]" />
              <h1 className="mt-3 text-xl font-bold text-[#0F172A]">
                Connected with Dr. Ananya Sharma
              </h1>
              <p className="mt-1 text-sm text-[#64748B]">
                Your emergency case has been logged at the Reception Desk.
              </p>
              <Link
                href="/receptionist"
                className="mt-5 rounded-lg bg-[#2563EB] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1E40AF]"
              >
                View Live Log in Reception Desk
              </Link>
            </div>
          ) : flow === "failed" ? (
            <div className="py-6 text-center">
              <h1 className="text-xl font-bold text-[#B91C1C]">
                Direct Line Busy — Try Alternative Immediately
              </h1>
              <p className="mt-1 text-sm text-[#64748B]">
                Please dial national emergency helpline <strong>108</strong> or
                call our backup triage desk.
              </p>
              <button
                onClick={() => setFlow("alternative")}
                className="mt-4 rounded-lg bg-[#B91C1C] px-5 py-2.5 text-xs font-semibold text-white"
              >
                Show Alternative Hospitals &amp; Numbers
              </button>
            </div>
          ) : flow === "alternative" ? (
            <div className="mt-5 space-y-3 text-xs">
              <h1 className="text-lg font-bold text-[#0F172A]">
                Alternative Emergency Contacts
              </h1>
              <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                <strong>National Ambulance Helpline:</strong> 108 / 112 (24/7)
              </div>
              <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                <strong>ArogyaCare Backup Desk:</strong>{" "}
                {state.settings.emergencyPhone}
              </div>
              <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                <strong>Clinic Address:</strong> {state.settings.address}
              </div>
            </div>
          ) : (
            <div className="mt-6">
              <h1 className="text-[22px] font-bold text-[#0F172A]">
                Emergency Assistance
              </h1>
              <p className="mt-1 text-sm text-[#64748B]">
                Do you need immediate medical assistance?
              </p>

              {flow === "initiation" && (
                <input
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Optional: briefly describe symptoms..."
                  className="mt-4 w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-sm focus:border-[#DC2626] focus:outline-none"
                />
              )}

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <button
                  onClick={handleDispatch}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#B91C1C] px-4 py-3 text-xs font-semibold text-white hover:bg-[#991B1B]"
                >
                  <Phone className="h-4 w-4" />
                  Call Emergency Services
                </button>
                <button
                  onClick={() => setFlow("connected")}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#DC2626] bg-white px-4 py-3 text-xs font-semibold text-[#B91C1C] hover:bg-[#FEF2F2]"
                >
                  <PlusSquare className="h-4 w-4" />
                  Contact Clinic
                </button>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
                >
                  Cancel
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
