"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Headset,
  History,
  Pill,
  Plus,
  Printer,
  Sparkles,
  Stethoscope,
  Trash2,
} from "lucide-react";
import { useClinic } from "@/context/ClinicContext";
import { StatusPill } from "@/components/StatusPill";
import { InvoiceModal } from "@/components/InvoiceModal";
import { calcAppointmentTotal, formatINR } from "@/lib/format";

const QUICK_RX_TEMPLATES = [
  {
    label: "Viral Fever",
    diagnosis: "Acute viral fever with mild fatigue",
    notes: "Rest, warm fluids, light diet. Monitor temperature; return if fever persists >48 hrs.",
  },
  {
    label: "Allergic Rhinitis",
    diagnosis: "Allergic rhinitis / sinus irritation",
    notes: "Steam inhalation twice daily, avoid dust & chilled beverages.",
  },
  {
    label: "Acidity / Gastritis",
    diagnosis: "Acute acid peptic gastritis",
    notes: "Small frequent meals, avoid spicy/oily food, drink plenty of water.",
  },
  {
    label: "Routine Checkup",
    diagnosis: "Stable vitals — routine preventive review",
    notes: "Continue balanced diet & 30 min daily walk. Next review in 3 months.",
  },
];

export function DoctorWorkspace({ doctorIdOverride }: { doctorIdOverride?: string }) {
  const {
    state,
    updateAssumeTime,
    setAppointmentStatus,
    updateDoctorNotes,
    addChargeToAppointment,
    removeChargeFromAppointment,
    addMedicineToAppointment,
    removeMedicineFromAppointment,
    completeAppointment,
  } = useClinic();

  const activeDoctorId =
    doctorIdOverride ??
    state.currentUser?.doctorId ??
    state.doctors[0]?.id;

  const doctor =
    state.doctors.find((d) => d.id === activeDoctorId) ?? state.doctors[0];

  const queue = useMemo(
    () =>
      state.appointments
        .filter((a) => a.status !== "cancelled")
        .sort((a, b) => a.queueNumber - b.queueNumber),
    [state.appointments]
  );

  const [selectedAptId, setSelectedAptId] = useState<string>(
    queue.find((a) => a.status === "in_consultation")?.id ??
      queue[0]?.id ??
      ""
  );

  const selectedApt =
    queue.find((a) => a.id === selectedAptId) ?? queue[0];

  const patient = selectedApt
    ? state.patients.find((p) => p.id === selectedApt.patientId)
    : null;

  // Local inputs
  const [assumeInput, setAssumeInput] = useState<string>("");
  const [chargeLabel, setChargeLabel] = useState("");
  const [chargeAmount, setChargeAmount] = useState("");
  const [followUpDate, setFollowUpDate] = useState("2026-12-27");
  const [followUpReason, setFollowUpReason] = useState("");
  const [followUpMode, setFollowUpMode] = useState<
    "none" | "direct" | "receptionist"
  >("receptionist");
  const [invoiceOpen, setInvoiceOpen] = useState(false);

  useEffect(() => {
    if (!selectedApt) {
      setAssumeInput("");
      return;
    }
    setAssumeInput(
      selectedApt.assumeTimeMins === null
        ? ""
        : String(selectedApt.assumeTimeMins)
    );
  }, [selectedApt?.id, selectedApt?.assumeTimeMins]);

  const receptionist = state.staff.find((s) => s.role === "receptionist");

  const bill =
    selectedApt && patient
      ? calcAppointmentTotal(
          selectedApt.consultationFee,
          selectedApt.charges,
          selectedApt.medicines,
          patient.plan === "paid"
        )
      : null;

  return (
    <div className="space-y-6">
      {/* Header + Receptionist Support Card */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-8">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-teal-200">
              <Stethoscope className="h-5 w-5" />
            </span>
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                {doctor.name} — Doctor Panel
              </h1>
              <p className="text-xs text-slate-500">
                {doctor.specialization} · {doctor.room} · Session Continuity
                Active
              </p>
            </div>
          </div>
          <span className="rounded-xl bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800">
            {queue.filter((a) => a.status !== "completed").length} Active in Queue
          </span>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-sky-200 bg-sky-50 p-4 shadow-sm lg:col-span-4">
          <Headset className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" />
          <div className="text-xs">
            <div className="font-bold text-sky-900">
              Receptionist Support: {receptionist?.name ?? "Front Desk"}
            </div>
            <p className="mt-0.5 text-sky-800">
              {receptionist?.deskNote ??
                "Front desk handles walk-ins, UPI checks & follow-ups."}
            </p>
          </div>
        </div>
      </div>

      {/* Queue + Session Continuity */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left: Live Queue & Previous Session History */}
        <section
          id="tour-doctor-history"
          className="space-y-5 lg:col-span-5"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="text-sm font-bold text-slate-900">Live Queue</h2>
            <div className="mt-3 space-y-2">
              {queue.map((apt) => (
                <button
                  key={apt.id}
                  onClick={() => {
                    setSelectedAptId(apt.id);
                    setAssumeInput(
                      apt.assumeTimeMins === null
                        ? ""
                        : String(apt.assumeTimeMins)
                    );
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl border p-3 text-left text-xs transition ${
                    selectedApt?.id === apt.id
                      ? "border-teal-600 bg-teal-50 ring-1 ring-teal-500"
                      : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div>
                    <div className="font-bold text-slate-900">
                      Q#{apt.queueNumber} · {apt.patientName}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {apt.appointmentNumber} · {apt.source} ·{" "}
                      {apt.doctorName}
                    </div>
                  </div>
                  <StatusPill status={apt.status} />
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <History className="h-4 w-4 text-teal-600" />
              Previous Session History{" "}
              {patient ? `(${patient.history.length})` : ""}
            </h2>
            <p className="mt-0.5 text-[11px] text-slate-500">
              Carried forward automatically from past visits.
            </p>
            <div className="mt-3 space-y-2.5">
              {patient?.history.map((h) => (
                <div
                  key={h.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs"
                >
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>{h.date}</span>
                    <span className="text-teal-700">{h.doctorName}</span>
                  </div>
                  <p className="mt-1 text-slate-700">
                    <strong>Complaint:</strong> {h.complaint}
                  </p>
                  <p className="text-slate-700">
                    <strong>Diagnosis:</strong> {h.diagnosis}
                  </p>
                  <p className="mt-1 text-slate-500">{h.notes}</p>
                  {h.medicines.length > 0 && (
                    <p className="mt-1 text-[11px] text-slate-600">
                      <strong>Rx:</strong>{" "}
                      {h.medicines.map((m) => `${m.name} ×${m.qty}`).join(", ")}
                    </p>
                  )}
                </div>
              ))}
              {patient && patient.history.length === 0 && (
                <p className="text-xs text-slate-500">
                  First-time patient — no previous visits recorded.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Right: Active Consultation, Charges, Retail Medicines, Assume Time & Dual Follow-up */}
        <section
          id="tour-doctor-session"
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7"
        >
          {selectedApt && patient && bill ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Consultation: {selectedApt.patientName}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {selectedApt.appointmentNumber} · {selectedApt.reason}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusPill status={selectedApt.status} />
                  {selectedApt.status === "waiting" && (
                    <button
                      onClick={() =>
                        setAppointmentStatus(selectedApt.id, "in_consultation")
                      }
                      className="rounded-lg bg-teal-600 px-3 py-1 text-xs font-semibold text-white hover:bg-teal-700"
                    >
                      Start Session
                    </button>
                  )}
                </div>
              </div>

              {/* Assume Time Control */}
              <div className="flex flex-wrap items-center gap-3 rounded-xl border border-sky-200 bg-sky-50 p-3 text-xs">
                <Clock className="h-4 w-4 text-sky-700" />
                <span className="font-semibold text-sky-900">
                  Live Assume Time (optional):
                </span>
                <input
                  type="number"
                  min={0}
                  max={240}
                  value={assumeInput}
                  onChange={(e) => setAssumeInput(e.target.value)}
                  placeholder="mins"
                  className="w-20 rounded-lg border border-sky-300 bg-white px-2 py-1 text-xs"
                />
                <button
                  onClick={() =>
                    updateAssumeTime(
                      selectedApt.id,
                      assumeInput === "" ? null : Number(assumeInput)
                    )
                  }
                  className="rounded-lg bg-sky-700 px-3 py-1 font-semibold text-white hover:bg-sky-800"
                >
                  Update Patient View
                </button>
                <span className="text-sky-700">
                  Current:{" "}
                  <strong>
                    {selectedApt.assumeTimeMins === null
                      ? "TBD"
                      : `${selectedApt.assumeTimeMins} min`}
                  </strong>
                </span>
              </div>

              {/* Quick Clinical Templates */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                  <Sparkles className="h-3 w-3 text-teal-600" />
                  1-Click Rx Templates:
                </span>
                {QUICK_RX_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.label}
                    type="button"
                    onClick={() =>
                      updateDoctorNotes(selectedApt.id, tpl.diagnosis, tpl.notes)
                    }
                    className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-medium text-teal-800 hover:bg-teal-100"
                  >
                    {tpl.label}
                  </button>
                ))}
              </div>

              {/* Diagnosis & Notes */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-slate-700">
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
                    placeholder="e.g. Acute viral fever"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Clinical Notes / Advice
                  </label>
                  <input
                    value={selectedApt.notes}
                    onChange={(e) =>
                      updateDoctorNotes(
                        selectedApt.id,
                        selectedApt.diagnosis,
                        e.target.value
                      )
                    }
                    placeholder="Rest, fluids, return if symptoms persist"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
              </div>

              {/* Add Treatment Charges */}
              <div className="rounded-xl border border-slate-200 p-3.5">
                <div className="text-xs font-bold text-slate-900">
                  Treatment Charges
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  <input
                    value={chargeLabel}
                    onChange={(e) => setChargeLabel(e.target.value)}
                    placeholder="e.g. ECG, Dressing, Injection"
                    className="min-w-[160px] flex-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                  <input
                    type="number"
                    min={1}
                    value={chargeAmount}
                    onChange={(e) => setChargeAmount(e.target.value)}
                    placeholder="₹ Amount"
                    className="w-28 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      addChargeToAppointment(
                        selectedApt.id,
                        chargeLabel,
                        Number(chargeAmount)
                      );
                      setChargeLabel("");
                      setChargeAmount("");
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-700"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add
                  </button>
                </div>
                {selectedApt.charges.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {selectedApt.charges.map((c) => (
                      <div
                        key={c.id}
                        className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs"
                      >
                        <span>{c.label}</span>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">
                            {formatINR(c.amount)}
                          </span>
                          <button
                            onClick={() =>
                              removeChargeFromAppointment(selectedApt.id, c.id)
                            }
                            className="text-slate-400 hover:text-rose-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Retail Medicine Selector with Live Stock Deduction */}
              <div className="rounded-xl border border-slate-200 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                    <Pill className="h-4 w-4 text-teal-600" />
                    Retail Medicines (Auto-deducts Live Stock)
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Click to add 1 unit
                  </span>
                </div>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {state.medicines.map((med) => (
                    <button
                      key={med.id}
                      disabled={med.stock <= 0}
                      onClick={() =>
                        addMedicineToAppointment(selectedApt.id, med.id, 1)
                      }
                      className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-left text-xs hover:border-teal-500 hover:bg-teal-50 disabled:opacity-40"
                    >
                      <div className="min-w-0">
                        <div className="truncate font-semibold text-slate-900">
                          {med.name}
                        </div>
                        <div className="text-[10px] text-slate-500">
                          {formatINR(med.price)} · Stock:{" "}
                          <strong
                            className={
                              med.stock <= med.lowStockThreshold
                                ? "text-rose-600"
                                : "text-emerald-700"
                            }
                          >
                            {med.stock}
                          </strong>
                        </div>
                      </div>
                      <Plus className="h-3.5 w-3.5 shrink-0 text-teal-700" />
                    </button>
                  ))}
                </div>

                {selectedApt.medicines.length > 0 && (
                  <div className="mt-3 space-y-1 border-t border-slate-100 pt-2">
                    {selectedApt.medicines.map((m) => (
                      <div
                        key={m.medicineId}
                        className="flex items-center justify-between rounded-lg bg-teal-50 px-2.5 py-1.5 text-xs"
                      >
                        <span className="font-medium text-teal-900">
                          {m.name} × {m.qty}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-teal-900">
                            {formatINR(m.qty * m.unitPrice)}
                          </span>
                          <button
                            onClick={() =>
                              removeMedicineFromAppointment(
                                selectedApt.id,
                                m.medicineId
                              )
                            }
                            className="text-teal-700 hover:text-rose-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Dual Follow-up + Complete */}
              <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-3.5 text-xs">
                <div className="font-bold text-slate-900">
                  Dual Follow-up Option
                </div>
                <div className="mt-2 flex flex-wrap gap-3">
                  {(
                    [
                      { id: "none", label: "No Follow-up" },
                      { id: "receptionist", label: "Send Request to Receptionist" },
                      { id: "direct", label: "Book Directly Now" },
                    ] as const
                  ).map((opt) => (
                    <label
                      key={opt.id}
                      className="flex cursor-pointer items-center gap-1.5"
                    >
                      <input
                        type="radio"
                        name="followupMode"
                        checked={followUpMode === opt.id}
                        onChange={() => setFollowUpMode(opt.id)}
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
                {followUpMode !== "none" && (
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    <input
                      type="date"
                      value={followUpDate}
                      onChange={(e) => setFollowUpDate(e.target.value)}
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                    />
                    <input
                      value={followUpReason}
                      onChange={(e) => setFollowUpReason(e.target.value)}
                      placeholder="Follow-up reason"
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
                <div className="text-sm font-bold text-slate-900">
                  Live Bill Total:{" "}
                  <span className="text-teal-700">
                    {formatINR(bill.grandTotal)}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setInvoiceOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:border-teal-500 hover:text-teal-700"
                  >
                    <Printer className="h-4 w-4" />
                    Print Rx & Bill
                  </button>
                  <button
                    disabled={selectedApt.status === "completed"}
                    onClick={() =>
                      completeAppointment(
                        selectedApt.id,
                        followUpMode === "none"
                          ? undefined
                          : {
                              mode: followUpMode,
                              date: followUpDate,
                              reason:
                                followUpReason ||
                                `Follow-up review for ${selectedApt.diagnosis || selectedApt.reason}`,
                            }
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {selectedApt.status === "completed"
                      ? "Session Completed"
                      : "Complete Session & Save History"}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <p className="text-sm text-slate-500">
              Select a patient from the queue to begin consultation.
            </p>
          )}
        </section>
      </div>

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
