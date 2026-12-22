"use client";

import React from "react";
import {
  CheckCircle2,
  Printer,
  ShieldCheck,
  X,
} from "lucide-react";
import { Appointment, ClinicSettings, Doctor, Patient } from "@/types/clinic";
import { calcAppointmentTotal, formatINR } from "@/lib/format";

interface InvoiceModalProps {
  open: boolean;
  onClose: () => void;
  appointment: Appointment;
  patient?: Patient | null;
  doctor?: Doctor | null;
  settings: ClinicSettings;
}

export function InvoiceModal({
  open,
  onClose,
  appointment,
  patient,
  doctor,
  settings,
}: InvoiceModalProps) {
  if (!open) return null;

  const isPaidMember = patient?.plan === "paid";
  const bill = calcAppointmentTotal(
    appointment.consultationFee,
    appointment.charges,
    appointment.medicines,
    isPaidMember
  );

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-900/60 p-3 backdrop-blur-sm sm:p-6">
      <div
        id="printable-invoice"
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-8"
      >
        {/* Top Action Bar (hidden when printing) */}
        <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-700">
            <ShieldCheck className="h-4 w-4" />
            Official Digital Invoice & Prescription Slip
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-teal-700"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              aria-label="Close invoice"
              className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Clinic Letterhead */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-teal-600 pb-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {settings.clinicName}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">{settings.address}</p>
            <p className="text-xs text-slate-500">
              Clinic Desk: {settings.clinicPhone} · Emergency:{" "}
              {settings.emergencyPhone}
            </p>
          </div>
          <div className="text-left sm:text-right">
            <div className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1 font-mono text-xs font-bold text-white">
              {appointment.appointmentNumber}
            </div>
            <div className="mt-1.5 text-xs text-slate-500">
              Date: <strong className="text-slate-800">{appointment.date}</strong>{" "}
              · Queue <strong className="text-teal-700">#{appointment.queueNumber}</strong>
            </div>
          </div>
        </div>

        {/* Patient & Doctor Meta */}
        <div className="mt-5 grid gap-4 rounded-xl bg-slate-50 p-4 text-xs sm:grid-cols-2">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Patient Details
            </div>
            <div className="mt-1 text-sm font-bold text-slate-900">
              {appointment.patientName}
            </div>
            <div className="text-slate-600">{appointment.patientPhone}</div>
            {patient && (
              <div className="text-slate-500">
                {patient.age} yrs · {patient.gender} ·{" "}
                <span className="font-semibold text-teal-700">
                  {patient.plan === "paid" ? "Paid Member" : "Free Plan"}
                </span>
              </div>
            )}
          </div>
          <div className="sm:text-right">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Consulting Specialist
            </div>
            <div className="mt-1 text-sm font-bold text-slate-900">
              {appointment.doctorName}
            </div>
            {doctor && (
              <>
                <div className="text-slate-600">{doctor.qualification}</div>
                <div className="text-slate-500">
                  {doctor.specialization} · {doctor.room}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Clinical Summary / Prescription */}
        <div className="mt-5 rounded-xl border border-slate-200 p-4 text-xs">
          <div className="font-bold uppercase tracking-wider text-teal-700">
            Rx & Clinical Summary
          </div>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            <p className="text-slate-700">
              <strong>Chief Complaint:</strong> {appointment.reason}
            </p>
            <p className="text-slate-700">
              <strong>Diagnosis:</strong>{" "}
              {appointment.diagnosis || "Pending / General Evaluation"}
            </p>
          </div>
          {appointment.notes && (
            <p className="mt-2 rounded-lg bg-teal-50/70 px-3 py-2 text-slate-700">
              <strong>Advice:</strong> {appointment.notes}
            </p>
          )}
        </div>

        {/* Itemized Bill Table */}
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2 pr-3">Description</th>
                <th className="py-2 pr-3 text-center">Qty</th>
                <th className="py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-2.5 pr-3 font-medium text-slate-800">
                  Consultation Fee{" "}
                  {appointment.isMemberReferral && (
                    <span className="ml-1 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                      Paid Member Referral Waived
                    </span>
                  )}
                </td>
                <td className="py-2.5 pr-3 text-center text-slate-500">1</td>
                <td className="py-2.5 text-right font-semibold text-slate-900">
                  {formatINR(bill.consultationFee)}
                </td>
              </tr>
              {appointment.charges.map((c) => (
                <tr key={c.id}>
                  <td className="py-2.5 pr-3 text-slate-700">{c.label}</td>
                  <td className="py-2.5 pr-3 text-center text-slate-500">1</td>
                  <td className="py-2.5 text-right font-semibold text-slate-900">
                    {formatINR(c.amount)}
                  </td>
                </tr>
              ))}
              {appointment.medicines.map((m) => (
                <tr key={m.medicineId}>
                  <td className="py-2.5 pr-3 text-slate-700">
                    Rx Medicine: {m.name} ({formatINR(m.unitPrice)} each)
                  </td>
                  <td className="py-2.5 pr-3 text-center text-slate-500">
                    {m.qty}
                  </td>
                  <td className="py-2.5 text-right font-semibold text-slate-900">
                    {formatINR(m.qty * m.unitPrice)}
                  </td>
                </tr>
              ))}
              {bill.memberDiscount > 0 && (
                <tr className="text-emerald-700">
                  <td className="py-2.5 pr-3 font-medium">
                    Paid Member Discount (10% off medicines)
                  </td>
                  <td className="py-2.5 pr-3 text-center">—</td>
                  <td className="py-2.5 text-right font-semibold">
                    -{formatINR(bill.memberDiscount)}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Total & Payment Stamp */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t-2 border-slate-900 pt-4">
          <div className="flex items-center gap-2">
            {appointment.paymentStatus === "paid" ? (
              <span className="inline-flex items-center gap-1.5 rounded-lg border-2 border-emerald-600 bg-emerald-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                PAID · {appointment.paymentMethod.toUpperCase()}
              </span>
            ) : (
              <span className="inline-flex items-center rounded-lg border-2 border-amber-500 bg-amber-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-amber-700">
                {appointment.paymentStatus === "pending_verification"
                  ? "PENDING VERIFICATION"
                  : "PAYMENT DUE"}
              </span>
            )}
            {appointment.upiRef && (
              <span className="font-mono text-[10px] text-slate-500">
                Ref: {appointment.upiRef}
              </span>
            )}
          </div>
          <div className="text-right">
            <div className="text-[11px] font-medium text-slate-500">
              Grand Total Payable
            </div>
            <div className="text-2xl font-extrabold text-teal-700">
              {formatINR(bill.grandTotal)}
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-[10px] text-slate-400">
          Computer-generated digital slip from {settings.clinicName} · No
          physical signature required. Thank you for trusting us with your care.
        </p>
      </div>
    </div>
  );
}
