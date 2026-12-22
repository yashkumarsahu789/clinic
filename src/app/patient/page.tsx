"use client";

import React, { useMemo, useState } from "react";
import {
  CalendarPlus,
  Clock,
  Crown,
  History,
  IndianRupee,
  Printer,
  Star,
  Ticket,
  Wallet,
} from "lucide-react";
import { useClinic } from "@/context/ClinicContext";
import { StatusPill } from "@/components/StatusPill";
import { DemoUpiQr } from "@/components/DemoUpiQr";
import { InvoiceModal } from "@/components/InvoiceModal";
import { calcAppointmentTotal, formatINR } from "@/lib/format";
import { TODAY } from "@/data/mockData";

export default function PatientPanelPage() {
  const {
    state,
    bookAppointment,
    submitPatientPayment,
    upgradePatientPlan,
    addReview,
  } = useClinic();

  const patientId =
    state.currentUser?.role === "patient" && state.currentUser.patientId
      ? state.currentUser.patientId
      : state.patients[0]?.id;

  const patient =
    state.patients.find((p) => p.id === patientId) ?? state.patients[0];

  const myAppointments = useMemo(
    () =>
      state.appointments
        .filter((a) => a.patientId === patient.id)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [state.appointments, patient.id]
  );

  const [selectedAptId, setSelectedAptId] = useState<string>("");

  const activeApt =
    myAppointments.find((a) => a.id === selectedAptId) ??
    myAppointments.find((a) => a.status !== "cancelled") ??
    myAppointments[0];

  // Booking form state
  const [doctorId, setDoctorId] = useState(state.doctors[0]?.id ?? "doc-1");
  const [date, setDate] = useState(TODAY);
  const [slot, setSlot] = useState("12:30 PM");
  const [reason, setReason] = useState("");

  // Payment state
  const [paymentChoice, setPaymentChoice] = useState<"upi" | "cash">("upi");
  const [upiRef, setUpiRef] = useState("");

  // Review state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [invoiceOpen, setInvoiceOpen] = useState(false);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    bookAppointment({
      patientId: patient.id,
      patientName: patient.name,
      patientPhone: patient.phone,
      doctorId,
      date,
      slot,
      reason: reason || "Routine Consultation",
      source: "online",
    });
    setReason("");
  };

  const bill = activeApt
    ? calcAppointmentTotal(
        activeApt.consultationFee,
        activeApt.charges,
        activeApt.medicines,
        patient.plan === "paid"
      )
    : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
              Welcome, {patient.name}
            </h1>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                patient.plan === "paid"
                  ? "bg-amber-50 text-amber-800 ring-1 ring-amber-200"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {patient.plan === "paid" && <Crown className="h-3 w-3" />}
              {patient.plan === "paid" ? "Paid Member" : "Free Plan"}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            {patient.phone} · {patient.age} yrs · {patient.gender} · Member
            since {patient.memberSince}
          </p>
        </div>

        {patient.plan === "free" ? (
          <button
            onClick={() => upgradePatientPlan(patient.id)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-amber-600 sm:w-auto"
          >
            <Crown className="h-4 w-4 shrink-0" />
            Upgrade to 1-Month Paid ({formatINR(state.settings.paidMembershipPrice)})
          </button>
        ) : (
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
            Paid Member perk active: <strong>₹0</strong> friend referral &{" "}
            <strong>10% off</strong> medicines
          </div>
        )}
      </div>

      {/* Live Queue & Assume Time */}
      <section
        id="tour-patient-queue"
        className="grid gap-5 lg:grid-cols-12"
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Ticket className="h-4 w-4 text-teal-600" />
              Live Queue & Assume Time
            </h2>
            {activeApt && <StatusPill status={activeApt.status} />}
          </div>

          {activeApt ? (
            <div className="mt-4 space-y-4">
              {myAppointments.length > 1 && (
                <div className="flex flex-wrap gap-1.5">
                  {myAppointments.map((apt) => (
                    <button
                      key={apt.id}
                      type="button"
                      onClick={() => setSelectedAptId(apt.id)}
                      className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                        activeApt.id === apt.id
                          ? "border-teal-600 bg-teal-50 text-teal-800"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {apt.appointmentNumber} (Q#{apt.queueNumber})
                    </button>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 gap-3 text-center min-[420px]:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="text-[11px] font-medium text-slate-500">
                    Appointment #
                  </div>
                  <div className="mt-1 font-mono text-sm font-bold text-slate-900 sm:text-base">
                    {activeApt.appointmentNumber}
                  </div>
                </div>
                <div className="rounded-xl border border-teal-200 bg-teal-50 p-3">
                  <div className="text-[11px] font-medium text-teal-700">
                    Live Queue #
                  </div>
                  <div className="mt-1 text-2xl font-bold text-teal-800">
                    #{activeApt.queueNumber}
                  </div>
                </div>
                <div className="rounded-xl border border-sky-200 bg-sky-50 p-3">
                  <div className="flex items-center justify-center gap-1 text-[11px] font-medium text-sky-700">
                    <Clock className="h-3 w-3" />
                    Assume Time
                  </div>
                  <div className="mt-1 text-xl font-bold text-sky-900">
                    {activeApt.assumeTimeMins === null
                      ? "TBD"
                      : activeApt.assumeTimeMins === 0
                      ? "Done"
                      : `${activeApt.assumeTimeMins} min`}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-xs text-slate-600">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span>
                    Doctor:{" "}
                    <strong className="text-slate-900">
                      {activeApt.doctorName}
                    </strong>
                  </span>
                  <span>
                    Slot:{" "}
                    <strong className="text-slate-900">
                      {activeApt.date} · {activeApt.slot}
                    </strong>
                  </span>
                </div>
                <p className="mt-1.5">
                  Reason:{" "}
                  <span className="font-medium text-slate-800">
                    {activeApt.reason}
                  </span>
                </p>
                {activeApt.isMemberReferral && (
                  <p className="mt-1.5 font-medium text-emerald-700">
                    Paid Member Referral applied — Consultation Fee waived to ₹0
                  </p>
                )}
              </div>
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-500">
              No appointments yet. Book one using the form on the right.
            </p>
          )}
        </div>

        {/* Book New Appointment */}
        <form
          onSubmit={handleBook}
          className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5"
        >
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <CalendarPlus className="h-4 w-4 text-teal-600" />
            Book Appointment
          </h2>
          <div>
            <label className="text-xs font-semibold text-slate-600">
              Select Doctor
            </label>
            <select
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs focus:border-teal-500 focus:outline-none"
            >
              {state.doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} — {formatINR(d.consultationFee)} ({d.room})
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-600">
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs focus:border-teal-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600">
                Time Slot
              </label>
              <select
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs focus:border-teal-500 focus:outline-none"
              >
                <option>10:00 AM</option>
                <option>11:30 AM</option>
                <option>12:30 PM</option>
                <option>05:30 PM</option>
                <option>06:30 PM</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600">
              Health Concern
            </label>
            <input
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g. Fever, throat pain, routine checkup"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs focus:border-teal-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-teal-600 py-2.5 text-xs font-semibold text-white hover:bg-teal-700"
          >
            Generate Queue # & Book
          </button>
        </form>
      </section>

      {/* Billing & UPI Section */}
      <section
        id="tour-patient-billing"
        className="grid gap-5 lg:grid-cols-12"
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <IndianRupee className="h-4 w-4 text-teal-600" />
              Expense Breakdown
            </h2>
            <div className="flex items-center gap-2">
              {activeApt && (
                <button
                  onClick={() => setInvoiceOpen(true)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-teal-500 hover:bg-teal-50 hover:text-teal-800"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print Slip / Rx
                </button>
              )}
              {activeApt && <StatusPill status={activeApt.paymentStatus} />}
            </div>
          </div>

          {activeApt && bill ? (
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between border-b border-slate-100 py-1.5">
                <span className="text-slate-600">
                  Consultation Fee{" "}
                  {activeApt.isMemberReferral && (
                    <span className="text-xs font-medium text-emerald-700">
                      (Referral Waived)
                    </span>
                  )}
                </span>
                <span className="font-medium text-slate-900">
                  {formatINR(bill.consultationFee)}
                </span>
              </div>

              {activeApt.charges.map((c) => (
                <div
                  key={c.id}
                  className="flex justify-between border-b border-slate-100 py-1.5"
                >
                  <span className="text-slate-600">{c.label}</span>
                  <span className="font-medium text-slate-900">
                    {formatINR(c.amount)}
                  </span>
                </div>
              ))}

              {activeApt.medicines.map((m) => (
                <div
                  key={m.medicineId}
                  className="flex justify-between border-b border-slate-100 py-1.5"
                >
                  <span className="text-slate-600">
                    Medicine: {m.name} × {m.qty}
                  </span>
                  <span className="font-medium text-slate-900">
                    {formatINR(m.qty * m.unitPrice)}
                  </span>
                </div>
              ))}

              {bill.memberDiscount > 0 && (
                <div className="flex justify-between border-b border-slate-100 py-1.5 text-emerald-700">
                  <span>Paid Member Discount (10% on Medicines)</span>
                  <span className="font-medium">
                    -{formatINR(bill.memberDiscount)}
                  </span>
                </div>
              )}

              <div className="flex justify-between pt-2 text-base font-bold text-slate-900">
                <span>Total Payable</span>
                <span className="text-teal-700">
                  {formatINR(bill.grandTotal)}
                </span>
              </div>

              {activeApt.upiRef && (
                <p className="pt-1 font-mono text-xs text-slate-500">
                  Submitted UPI Ref: {activeApt.upiRef}
                </p>
              )}
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-500">No active bill yet.</p>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Wallet className="h-4 w-4 text-teal-600" />
            Choose Payment Method
          </h2>

          {activeApt && bill ? (
            activeApt.paymentStatus === "paid" ? (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center text-sm font-semibold text-emerald-800">
                Payment Verified & Paid — Receipt Issued!
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentChoice("upi")}
                    className={`rounded-xl border py-2 text-xs font-semibold ${
                      paymentChoice === "upi"
                        ? "border-teal-600 bg-teal-50 text-teal-800"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    Online (UPI QR)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentChoice("cash")}
                    className={`rounded-xl border py-2 text-xs font-semibold ${
                      paymentChoice === "cash"
                        ? "border-teal-600 bg-teal-50 text-teal-800"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    Offline (Cash)
                  </button>
                </div>

                {paymentChoice === "upi" ? (
                  <>
                    <DemoUpiQr
                      upiId={state.settings.upiId}
                      payeeName={state.settings.upiPayeeName}
                      amount={bill.grandTotal}
                    />
                    <input
                      value={upiRef}
                      onChange={(e) => setUpiRef(e.target.value)}
                      placeholder="Optional UPI Ref / UTR (demo auto-fills)"
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 font-mono text-xs focus:border-teal-500 focus:outline-none"
                    />
                  </>
                ) : (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
                    Pay <strong>{formatINR(bill.grandTotal)}</strong> in cash at
                    the Front Desk. Receptionist will click{" "}
                    <strong>Verify & Mark Paid</strong> to update your receipt.
                  </div>
                )}

                <button
                  onClick={() =>
                    submitPatientPayment(activeApt.id, paymentChoice, upiRef)
                  }
                  className="w-full rounded-xl bg-slate-900 py-2.5 text-xs font-semibold text-white hover:bg-teal-700"
                >
                  {paymentChoice === "upi"
                    ? "I've Paid via UPI — Submit for Verification"
                    : "Confirm Offline Cash Payment"}
                </button>
              </div>
            )
          ) : null}
        </div>
      </section>

      {/* Visit History & Submit Review */}
      <section className="grid gap-5 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <History className="h-4 w-4 text-teal-600" />
            Past Session History ({patient.history.length})
          </h2>
          <div className="mt-4 space-y-3">
            {patient.history.map((h) => (
              <div
                key={h.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-slate-900">
                    {h.date} · {h.doctorName}
                  </span>
                  <span className="font-semibold text-teal-700">
                    {formatINR(h.totalAmount)}
                  </span>
                </div>
                <p className="mt-1 text-slate-700">
                  <strong>Complaint:</strong> {h.complaint}
                </p>
                <p className="text-slate-700">
                  <strong>Diagnosis:</strong> {h.diagnosis}
                </p>
                {h.medicines.length > 0 && (
                  <p className="mt-1 text-slate-500">
                    Medicines:{" "}
                    {h.medicines.map((m) => `${m.name} (×${m.qty})`).join(", ")}
                  </p>
                )}
              </div>
            ))}
            {patient.history.length === 0 && (
              <p className="text-xs text-slate-500">No past sessions yet.</p>
            )}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!comment.trim()) return;
            addReview(patient.name, rating, comment, patient.plan === "paid");
            setComment("");
          }}
          className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5"
        >
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Star className="h-4 w-4 text-amber-500" />
            Share a Clinic Review
          </h2>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                type="button"
                key={n}
                onClick={() => setRating(n)}
                className="p-1"
              >
                <Star
                  className={`h-5 w-5 ${
                    n <= rating
                      ? "fill-amber-400 text-amber-400"
                      : "text-slate-300"
                  }`}
                />
              </button>
            ))}
          </div>
          <textarea
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="How was your visit and live queue experience?"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs focus:border-teal-500 focus:outline-none"
          />
          <button
            type="submit"
            className="w-full rounded-xl bg-teal-600 py-2 text-xs font-semibold text-white hover:bg-teal-700"
          >
            Publish Review
          </button>
        </form>
      </section>

      {activeApt && (
        <InvoiceModal
          open={invoiceOpen}
          onClose={() => setInvoiceOpen(false)}
          appointment={activeApt}
          patient={patient}
          doctor={state.doctors.find((d) => d.id === activeApt.doctorId)}
          settings={state.settings}
        />
      )}
    </div>
  );
}
