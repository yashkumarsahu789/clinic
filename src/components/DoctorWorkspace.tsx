"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Bell,
  FileDown,
  Plus,
  Siren,
  Stethoscope,
  Trash2,
} from "lucide-react";
import { useClinic } from "@/context/ClinicContext";
import { StatusPill } from "@/components/StatusPill";
import { InvoiceModal } from "@/components/InvoiceModal";

export function DoctorWorkspace({
  doctorIdOverride,
  embedded = false,
}: {
  doctorIdOverride?: string;
  embedded?: boolean;
}) {
  const {
    state,
    updateDoctorNotes,
    addMedicineToAppointment,
    removeMedicineFromAppointment,
    completeAppointment,
    showToast,
  } = useClinic();

  const activeDoctorId =
    doctorIdOverride ?? state.currentUser?.doctorId ?? state.doctors[0]?.id;

  const doctor =
    state.doctors.find((d) => d.id === activeDoctorId) ?? state.doctors[0];

  const [queueTab, setQueueTab] = useState<"waiting" | "active" | "done">(
    "waiting"
  );
  const [invoiceOpen, setInvoiceOpen] = useState(false);
  const [selectedMedId, setSelectedMedId] = useState(
    state.medicines[0]?.id ?? "med-1"
  );
  const [followUpDate, setFollowUpDate] = useState("2027-01-02");
  const [treatmentPlan, setTreatmentPlan] = useState(
    "Bronchodilator + symptomatic relief, warm saline gargles"
  );

  // Vitals state
  const [bp, setBp] = useState("128/82");
  const [pulse, setPulse] = useState("78");
  const [temp, setTemp] = useState("98.6");
  const [spo2, setSpo2] = useState("99");
  const [weight, setWeight] = useState("72");
  const [height, setHeight] = useState("175");

  const queue = useMemo(() => {
    const base = state.appointments.filter((a) => a.status !== "cancelled");
    if (queueTab === "done") return base.filter((a) => a.status === "completed");
    if (queueTab === "active")
      return base.filter((a) => a.status === "in_consultation");
    return base.filter(
      (a) =>
        a.status === "waiting" ||
        a.status === "pending_verification" ||
        a.status === "in_consultation"
    );
  }, [state.appointments, queueTab]);

  const [selectedAptId, setSelectedAptId] = useState<string>(
    state.appointments[0]?.id ?? ""
  );

  const selectedApt =
    queue.find((a) => a.id === selectedAptId) ??
    queue[0] ??
    state.appointments[0];

  const patient = selectedApt
    ? state.patients.find((p) => p.id === selectedApt.patientId)
    : null;

  useEffect(() => {
    if (selectedApt && !queue.some((a) => a.id === selectedAptId) && queue[0]) {
      setSelectedAptId(queue[0].id);
    }
  }, [queue, selectedApt, selectedAptId]);

  const remainingCount = state.appointments.filter(
    (a) => a.status !== "completed" && a.status !== "cancelled"
  ).length;

  return (
    <div className={embedded ? "" : "min-h-screen bg-[#F8FAFC]"}>
      {/* Focused Clinical Header */}
      {!embedded && (
        <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white">
          <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0F766E] text-white">
                <Stethoscope className="h-5 w-5" />
              </span>
              <div className="min-w-0 leading-tight">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="truncate text-sm font-bold text-[#0F172A]">
                    {doctor.name}
                  </span>
                  <span className="hidden shrink-0 rounded-full bg-[#F0FDF4] px-2 py-0.5 text-[10px] font-semibold text-[#15803D] min-[420px]:inline-flex">
                    Available
                  </span>
                </div>
                <div className="truncate text-[11px] text-[#64748B]">
                  {doctor.specialization} · {doctor.room}
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <span className="hidden rounded-lg bg-[#F1F5F9] px-3 py-1.5 text-xs font-medium text-[#0F172A] tabular-nums md:inline-flex">
                Consultations: {state.appointments.filter((a) => a.status === "completed").length} / {state.appointments.length}
              </span>
              <Link
                href="/emergency"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#DC2626] px-2.5 py-2 text-xs font-semibold text-white hover:bg-[#B91C1C] sm:px-3"
              >
                <Siren className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline">Emergency</span>
              </Link>
              <button
                aria-label="Notifications"
                className="relative rounded-lg border border-[#E2E8F0] p-2 text-[#64748B]"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#2563EB] text-[10px] font-bold text-white">
                  1
                </span>
              </button>
              <Link
                href="/"
                className="inline-flex rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC] sm:px-3"
              >
                Exit
              </Link>
            </div>
          </div>
          {/* Mobile Clinical Info Strip */}
          <div className="flex items-center justify-between border-t border-[#F1F5F9] bg-[#F8FAFC] px-4 py-1.5 text-[11px] font-medium text-[#64748B] md:hidden">
            <span>25/12/2026</span>
            <span className="tabular-nums text-[#0F172A]">
              Consultations: {state.appointments.filter((a) => a.status === "completed").length} / {state.appointments.length}
            </span>
          </div>
        </header>
      )}

      {/* 3-Column Clinical Workspace */}
      <main className="mx-auto grid max-w-[1440px] gap-4 overflow-x-clip px-3 py-4 pb-24 sm:gap-5 sm:px-6 sm:py-5 sm:pb-24 lg:grid-cols-12">
        {/* Left: Patient Queue */}
        <section
          id="tour-doctor-history"
          className="min-w-0 rounded-xl border border-[#E2E8F0] bg-white p-4 lg:col-span-3"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-semibold text-[#0F172A]">
              Patient Queue
            </h2>
            <span className="text-xs text-[#64748B]">
              {remainingCount} remaining
            </span>
          </div>

          <div className="mt-3 grid grid-cols-3 rounded-lg bg-[#F1F5F9] p-1 text-[11px] font-semibold">
            {(["waiting", "active", "done"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setQueueTab(t)}
                className={`rounded-md py-1.5 capitalize transition ${
                  queueTab === t
                    ? "bg-white text-[#0F172A] shadow-sm"
                    : "text-[#64748B]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="mt-3 space-y-2">
            {queue.map((apt) => (
              <button
                key={apt.id}
                onClick={() => setSelectedAptId(apt.id)}
                className={`w-full rounded-xl border p-3 text-left text-xs transition ${
                  selectedApt?.id === apt.id
                    ? "border-[#2563EB] bg-[#EFF6FF]/60 ring-1 ring-[#2563EB]"
                    : "border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono font-bold text-[#2563EB]">
                    Token #A-{apt.queueNumber}
                  </span>
                  <StatusPill status={apt.status} />
                </div>
                <div className="mt-1.5 font-semibold text-[#0F172A]">
                  {apt.patientName}
                </div>
                <div className="tabular-nums text-[11px] text-[#64748B]">
                  {apt.slot} · {apt.source}
                </div>
              </button>
            ))}
            {queue.length === 0 && (
              <p className="py-4 text-center text-xs text-[#64748B]">
                No patients in this tab.
              </p>
            )}
          </div>
        </section>

        {/* Center: Vitals + Clinical Assessment + Prescription Builder */}
        <section
          id="tour-doctor-session"
          className="min-w-0 space-y-4 sm:space-y-5 lg:col-span-6"
        >
          {!selectedApt ? (
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-8 text-center">
              <h2 className="text-base font-semibold text-[#0F172A]">
                No Patients in Queue
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                New online bookings and walk-in registrations will appear here
                automatically.
              </p>
            </div>
          ) : (
            <>
              {/* Patient Header + 6 Vitals Strip */}
              <div className="min-w-0 rounded-xl border border-[#E2E8F0] bg-white p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h1 className="text-lg font-bold text-[#0F172A] sm:text-[22px]">
                        {selectedApt.patientName}
                      </h1>
                      <span className="rounded-md bg-[#F1F5F9] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#64748B]">
                        PT-10482
                      </span>
                    </div>
                    <p className="text-xs text-[#64748B]">
                      {patient?.age ?? 34} yrs · {patient?.gender ?? "Male"} ·
                      Visit Type: {selectedApt.source}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#EFF6FF] px-3 py-1 font-mono text-xs font-bold text-[#1E40AF]">
                    Token #A-{selectedApt.queueNumber}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 min-[460px]:grid-cols-3 sm:grid-cols-6">
                  {[
                    { label: "BP (mmHg)", val: bp, set: setBp },
                    { label: "Pulse (bpm)", val: pulse, set: setPulse },
                    { label: "Temp (°F)", val: temp, set: setTemp },
                    { label: "SpO2 (%)", val: spo2, set: setSpo2 },
                    { label: "Weight (kg)", val: weight, set: setWeight },
                    { label: "Height (cm)", val: height, set: setHeight },
                  ].map((v) => (
                    <div key={v.label}>
                      <label className="block truncate text-[10px] font-medium text-[#64748B]">
                        {v.label}
                      </label>
                      <input
                        value={v.val}
                        onChange={(e) => v.set(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#E2E8F0] px-2 py-1.5 tabular-nums text-xs font-semibold text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Clinical Assessment */}
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
                <h2 className="text-[18px] font-semibold text-[#0F172A]">
                  Clinical Assessment
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-medium text-[#64748B]">
                      Chief Complaint
                    </label>
                    <input
                      value={selectedApt.reason}
                      readOnly
                      className="mt-1 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-[#64748B]">
                      Diagnosis
                    </label>
                    <input
                      value={selectedApt.diagnosis}
                      onChange={(e) =>
                        updateDoctorNotes(
                          selectedApt.id,
                          e.target.value,
                          selectedApt.notes
                        )
                      }
                      placeholder="Enter diagnosis..."
                      className="mt-1 w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-xs focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-3">
                  <label className="text-xs font-medium text-[#64748B]">
                    Symptoms &amp; Clinical Observations
                  </label>
                  <textarea
                    rows={3}
                    value={selectedApt.notes}
                    onChange={(e) =>
                      updateDoctorNotes(
                        selectedApt.id,
                        selectedApt.diagnosis,
                        e.target.value
                      )
                    }
                    className="mt-1 w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-xs focus:border-[#2563EB] focus:outline-none"
                  />
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label className="text-xs font-medium text-[#64748B]">
                      Treatment Plan
                    </label>
                    <input
                      value={treatmentPlan}
                      onChange={(e) => setTreatmentPlan(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-xs focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-[#64748B]">
                      Follow-up Date
                    </label>
                    <input
                      type="date"
                      value={followUpDate}
                      onChange={(e) => setFollowUpDate(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-xs tabular-nums focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Prescription Builder */}
              <div className="min-w-0 rounded-xl border border-[#E2E8F0] bg-white p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[18px] font-semibold text-[#0F172A]">
                    Prescription Builder
                  </h2>
                  <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
                    <select
                      value={selectedMedId}
                      onChange={(e) => setSelectedMedId(e.target.value)}
                      className="min-w-0 flex-1 rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs sm:flex-none"
                    >
                      {state.medicines.map((m) => (
                        <option
                          key={m.id}
                          value={m.id}
                          disabled={m.stock <= 0}
                        >
                          {m.name} (Stock: {m.stock})
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() =>
                        addMedicineToAppointment(
                          selectedApt.id,
                          selectedMedId,
                          1
                        )
                      }
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#1E40AF] hover:bg-[#DBEAFE]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add Medicine
                    </button>
                  </div>
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[460px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E2E8F0] text-[#64748B]">
                        <th className="py-2 pr-3 font-medium">Medicine</th>
                        <th className="py-2 pr-3 font-medium">Dosage</th>
                        <th className="py-2 pr-3 font-medium">Frequency</th>
                        <th className="py-2 pr-3 font-medium">Duration</th>
                        <th className="py-2 text-right font-medium">Remove</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F1F5F9]">
                      {selectedApt.medicines.map((m) => (
                        <tr key={m.medicineId}>
                          <td className="py-2.5 pr-3 font-semibold text-[#0F172A]">
                            {m.name}
                          </td>
                          <td className="py-2.5 pr-3 text-[#64748B]">
                            {m.qty} unit
                          </td>
                          <td className="py-2.5 pr-3 text-[#64748B]">1-0-1</td>
                          <td className="py-2.5 pr-3 text-[#64748B]">5 days</td>
                          <td className="py-2.5 text-right">
                            <button
                              onClick={() =>
                                removeMedicineFromAppointment(
                                  selectedApt.id,
                                  m.medicineId
                                )
                              }
                              className="text-[#DC2626] hover:text-[#991B1B]"
                              aria-label={`Remove ${m.name}`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#F1F5F9] pt-4">
                  <button
                    onClick={() => showToast("Prescription saved to patient record")}
                    className="rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
                  >
                    Save Prescription
                  </button>
                  <button
                    onClick={() => setInvoiceOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
                  >
                    <FileDown className="h-3.5 w-3.5" />
                    Generate PDF
                  </button>
                  <button
                    onClick={() =>
                      completeAppointment(selectedApt.id, {
                        mode: "receptionist",
                        date: followUpDate,
                        reason: "Specialist referral follow-up",
                      })
                    }
                    className="rounded-lg bg-[#F5F3FF] px-3.5 py-2 text-xs font-semibold text-[#6D28D9] hover:bg-[#EDE9FE]"
                  >
                    Refer Patient
                  </button>
                  <button
                    disabled={selectedApt.status === "completed"}
                    onClick={() => completeAppointment(selectedApt.id)}
                    className="rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-50"
                  >
                    {selectedApt.status === "completed"
                      ? "Completed"
                      : "Complete Consultation"}
                  </button>
                </div>
              </div>
            </>
          )}
        </section>

        {/* Right: Critical Allergy Alert + Medical History */}
        <aside className="min-w-0 space-y-4 lg:col-span-3">
          <div className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] p-4 text-xs">
            <div className="flex items-center gap-1.5 font-bold text-[#991B1B]">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              Critical Allergy Alert
            </div>
            <p className="mt-1.5 font-semibold text-[#B91C1C]">
              Penicillin / Amoxicillin
            </p>
            <p className="mt-0.5 text-[#991B1B]">
              Severe urticaria &amp; bronchospasm recorded (04/2024).
            </p>
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 text-xs">
            <h2 className="text-[15px] font-semibold text-[#0F172A]">
              Medical History
            </h2>

            <div className="mt-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                Existing Diagnoses
              </div>
              <p className="mt-1 text-[#0F172A]">
                • Mild Seasonal Allergic Rhinitis
              </p>
            </div>

            <div className="mt-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                Current Medications
              </div>
              <p className="mt-1 text-[#64748B]">
                • Montelukast 10mg HS (PRN)
              </p>
            </div>

            <div className="mt-3 space-y-2">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                Previous Consultations
              </div>
              {patient?.history.map((h) => (
                <div
                  key={h.id}
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-2.5"
                >
                  <div className="font-semibold text-[#0F172A]">
                    {h.date} · {h.doctorName}
                  </div>
                  <div className="mt-0.5 text-[#0F766E]">{h.diagnosis}</div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </main>

      {selectedApt && (
        <InvoiceModal
          open={invoiceOpen}
          onClose={() => setInvoiceOpen(false)}
          appointment={selectedApt}
          patient={patient}
          doctor={doctor}
          settings={state.settings}
        />
      )}
    </div>
  );
}
