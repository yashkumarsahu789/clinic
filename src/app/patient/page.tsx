"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Bell,
  FileDown,
  FileText,
  Siren,
  Wallet,
} from "lucide-react";
import { useClinic } from "@/context/ClinicContext";
import { ArogyaLogo } from "@/components/ArogyaLogo";
import { StatusPill } from "@/components/StatusPill";
import { DemoUpiQr } from "@/components/DemoUpiQr";
import { InvoiceModal } from "@/components/InvoiceModal";
import { calcAppointmentTotal, formatINR } from "@/lib/format";
import { TODAY } from "@/data/mockData";

const TIME_SLOTS = ["09:30", "10:30", "11:15", "14:00", "15:30", "16:45"];

export default function PatientPanelPage() {
  const {
    state,
    bookAppointment,
    submitPatientPayment,
    setAppointmentStatus,
    upgradePatientPlan,
  } = useClinic();

  const patientId =
    state.currentUser?.role === "patient" && state.currentUser.patientId
      ? state.currentUser.patientId
      : state.patients[0]?.id;

  const patient =
    state.patients.find((p) => p.id === patientId) ?? state.patients[0] ?? null;

  const myAppointments = useMemo(
    () =>
      patient
        ? state.appointments
            .filter((a) => a.patientId === patient.id)
            .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        : [],
    [state.appointments, patient]
  );

  const [invoiceOpen, setInvoiceOpen] = useState(false);
  const [invoiceAptId, setInvoiceAptId] = useState<string | null>(null);
  const [payAptId, setPayAptId] = useState<string | null>(null);
  const [payModalOpen, setPayModalOpen] = useState(false);
  const [payChoice, setPayChoice] = useState<"upi" | "cash">("upi");
  const [upiRef, setUpiRef] = useState("");

  // Booking sidebar state
  const [dept, setDept] = useState("General Medicine");
  const [doctorId, setDoctorId] = useState(state.doctors[0]?.id ?? "doc-1");
  const [date, setDate] = useState(TODAY);
  const [slot, setSlot] = useState("10:30");

  const activeApt =
    myAppointments.find((a) => a.status !== "cancelled") ?? myAppointments[0];
  const payApt =
    myAppointments.find((a) => a.id === payAptId) ?? activeApt;
  const invoiceApt =
    myAppointments.find((a) => a.id === invoiceAptId) ?? activeApt;
  const patientCode = patient
    ? patient.id === "pat-1"
      ? "PT-10482"
      : `PT-${patient.id.slice(-5).toUpperCase()}`
    : "—";

  const pendingAmount = useMemo(() => {
    if (!patient) return 0;
    return myAppointments.reduce((sum, apt) => {
      if (apt.paymentStatus === "paid") return sum;
      return (
        sum +
        calcAppointmentTotal(
          apt.consultationFee,
          apt.charges,
          apt.medicines,
          patient.plan === "paid"
        ).grandTotal
      );
    }, 0);
  }, [myAppointments, patient]);

  const unpaidCount = myAppointments.filter(
    (a) => a.paymentStatus !== "paid"
  ).length;

  const bill =
    payApt && patient
      ? calcAppointmentTotal(
          payApt.consultationFee,
          payApt.charges,
          payApt.medicines,
          patient.plan === "paid"
        )
      : null;

  if (!patient) {
    return (
      <div className="min-h-screen bg-[#F8FAFC]">
        <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
            <ArogyaLogo subtitle="" />
            <Link
              href="/signup"
              className="rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
            >
              Create Account
            </Link>
          </div>
        </header>
        <main className="mx-auto max-w-lg px-4 py-16 text-center">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-8">
            <h1 className="text-xl font-bold text-[#0F172A]">
              No Patient Account Found
            </h1>
            <p className="mt-2 text-sm text-[#64748B]">
              Create a patient account to book appointments, track live tokens,
              and manage billing.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/signup"
                className="rounded-lg bg-[#2563EB] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1E40AF]"
              >
                Create Account
              </Link>
              <Link
                href="/"
                className="rounded-lg border border-[#E2E8F0] bg-white px-5 py-2.5 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    bookAppointment({
      patientId: patient.id,
      patientName: patient.name,
      patientPhone: patient.phone,
      doctorId,
      date,
      slot,
      reason: `${dept} Consultation`,
      source: "online",
    });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Stitch Patient Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <ArogyaLogo subtitle="" />
            <span className="hidden h-5 w-px bg-[#E2E8F0] sm:inline-block" />
            <span className="hidden truncate text-sm text-[#64748B] sm:inline">
              Welcome,{" "}
              <strong className="font-semibold text-[#0F172A]">
                {patient.name}
              </strong>{" "}
              <span className="font-mono text-xs">({patientCode})</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/emergency"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#B91C1C] px-3 py-2 text-xs font-semibold text-white hover:bg-[#991B1B]"
            >
              <Siren className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Emergency</span>
            </Link>
            <button
              aria-label="Notifications"
              className="relative rounded-lg border border-[#E2E8F0] bg-white p-2 text-[#64748B] hover:bg-[#F8FAFC]"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#DC2626] text-[10px] font-bold text-white">
                {Math.max(unpaidCount, 1)}
              </span>
            </button>
            <div className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-2 py-1.5 text-xs sm:px-2.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] font-bold text-[#1E40AF]">
                {patient.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)}
              </span>
              <span className="hidden font-semibold text-[#0F172A] sm:inline">
                {patient.name.split(" ")[0]} {patient.name.split(" ")[1]?.[0]}.
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 pb-24 sm:px-6 sm:pb-24">
        {/* 4 Summary KPIs */}
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
            <div className="text-xs font-medium text-[#64748B]">
              Upcoming Appointment
            </div>
            <div className="tabular-nums mt-1 text-xl font-bold text-[#0F172A] sm:text-2xl">
              {activeApt?.date ?? "26/12/2026"}
            </div>
            <div className="mt-1 text-xs font-medium text-[#0F766E]">
              {`${activeApt?.slot ?? "10:30"} · ${activeApt?.doctorName ?? "Dr. Ananya Sharma"}`}
            </div>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
            <div className="text-xs font-medium text-[#64748B]">
              Previous Visits
            </div>
            <div className="tabular-nums mt-1 text-2xl font-bold text-[#0F172A]">
              {patient.history.length + 2}
            </div>
            <div className="mt-1 text-xs text-[#64748B]">
              Last visit: {patient.history[0]?.date ?? "12/11/2026"}
            </div>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
            <div className="text-xs font-medium text-[#64748B]">
              Pending Payments
            </div>
            <div className="tabular-nums mt-1 text-2xl font-bold text-[#EA580C]">
              {formatINR(pendingAmount)}
            </div>
            <div className="mt-1 text-xs text-[#64748B]">
              {`${unpaidCount} unpaid invoice${unpaidCount === 1 ? "" : "s"}`}
            </div>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
            <div className="text-xs font-medium text-[#64748B]">
              Prescriptions
            </div>
            <div className="tabular-nums mt-1 text-2xl font-bold text-[#0F172A]">
              {patient.history.length + 1}
            </div>
            <div className="mt-1 text-xs text-[#64748B]">
              Available to download
            </div>
          </div>
        </section>

        {/* Main 2-Column Layout */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column */}
          <div className="min-w-0 space-y-6 lg:col-span-8">
            {/* Upcoming Appointment & Live Queue */}
            <section
              id="tour-patient-queue"
              className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6"
            >
              {!activeApt ? (
                <div className="py-8 text-center">
                  <h2 className="text-base font-semibold text-[#0F172A]">
                    No Upcoming Appointments
                  </h2>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Choose a department, doctor, and 24-hr slot in the booking
                    panel to generate your live token.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                        Upcoming Appointment
                      </div>
                      <h2 className="mt-1 text-xl font-bold text-[#0F172A]">
                        {activeApt.doctorName}
                      </h2>
                      <p className="text-xs text-[#64748B]">
                        {state.doctors.find((d) => d.id === activeApt.doctorId)
                          ?.specialization ?? "General Medicine"}{" "}
                        ·{" "}
                        {state.doctors.find((d) => d.id === activeApt.doctorId)
                          ?.room ?? "Consultation Room 2"}
                      </p>
                    </div>
                    <StatusPill status={activeApt.status} />
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs sm:grid-cols-3">
                    <div>
                      <div className="text-[#64748B]">Date</div>
                      <div className="tabular-nums mt-0.5 font-semibold text-[#0F172A]">
                        {activeApt.date}
                      </div>
                    </div>
                    <div>
                      <div className="text-[#64748B]">Time / Assume Time</div>
                      <div className="tabular-nums mt-0.5 font-semibold text-[#0F172A]">
                        {activeApt.slot} ·{" "}
                        <span className="text-[#0F766E]">
                          {activeApt.assumeTimeMins === null
                            ? "Est. TBD"
                            : `~${activeApt.assumeTimeMins} min wait`}
                        </span>
                      </div>
                    </div>
                    <div>
                      <div className="text-[#64748B]">Queue Status</div>
                      <span className="mt-0.5 inline-flex items-center rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-2.5 py-0.5 font-semibold text-[#B45309]">
                        Token #A-{activeApt.queueNumber} · Waiting
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      onClick={() => setInvoiceOpen(true)}
                      className="rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
                    >
                      View Details / Rx PDF
                    </button>
                    <button
                      onClick={() =>
                        setAppointmentStatus(activeApt.id, "cancelled")
                      }
                      className="rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                    >
                      Cancel Appointment
                    </button>
                  </div>
                </>
              )}
            </section>

            {/* Medical History & Prescriptions */}
            <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-[18px] font-semibold text-[#0F172A]">
                  Medical History &amp; Prescriptions
                </h2>
                <span className="text-[11px] font-medium text-[#64748B]">
                  Private to {patient.name}
                </span>
              </div>

              <div className="mt-4 divide-y divide-[#F1F5F9]">
                {patient.history.map((h) => (
                  <div
                    key={h.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-4 text-xs"
                  >
                    <div>
                      <div className="font-semibold text-[#0F172A]">
                        {h.complaint}
                      </div>
                      <div className="mt-0.5 text-[#64748B]">
                        {h.date} · {h.doctorName}
                      </div>
                      <div className="mt-0.5 text-[#0F766E]">{h.diagnosis}</div>
                    </div>
                    <button
                      onClick={() => setInvoiceOpen(true)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
                    >
                      <FileDown className="h-3.5 w-3.5" />
                      Prescription PDF
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Billing & Invoices */}
            <section
              id="tour-patient-billing"
              className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[18px] font-semibold text-[#0F172A]">
                  Billing &amp; Invoices
                </h2>
                {activeApt && activeApt.paymentStatus !== "paid" && (
                  <button
                    onClick={() => setPayModalOpen(!payModalOpen)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1E40AF]"
                  >
                    <Wallet className="h-3.5 w-3.5" />
                    Pay via UPI / Cash
                  </button>
                )}
              </div>

              {payModalOpen && payApt && bill && (
                <div className="mt-4 grid gap-4 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF]/60 p-4 sm:grid-cols-2">
                  <DemoUpiQr
                    upiId={state.settings.upiId}
                    payeeName={state.settings.upiPayeeName}
                    amount={bill.grandTotal}
                  />
                  <div className="space-y-3 text-xs">
                    <div className="rounded-lg border border-[#BFDBFE] bg-white px-3 py-2 font-medium text-[#1E40AF]">
                      Paying Invoice:{" "}
                      <span className="font-mono font-bold">
                        {payApt.appointmentNumber}
                      </span>{" "}
                      ({formatINR(bill.grandTotal)})
                      {bill.memberDiscount > 0 && (
                        <div className="mt-0.5 text-[11px] text-[#15803D]">
                          Paid Member 10% medicine discount applied (-
                          {formatINR(bill.memberDiscount)})
                        </div>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setPayChoice("upi")}
                        className={`rounded-lg border py-2 font-semibold ${
                          payChoice === "upi"
                            ? "border-[#2563EB] bg-white text-[#1E40AF]"
                            : "border-[#E2E8F0] bg-white/60 text-[#64748B]"
                        }`}
                      >
                        Online (UPI)
                      </button>
                      <button
                        type="button"
                        onClick={() => setPayChoice("cash")}
                        className={`rounded-lg border py-2 font-semibold ${
                          payChoice === "cash"
                            ? "border-[#2563EB] bg-white text-[#1E40AF]"
                            : "border-[#E2E8F0] bg-white/60 text-[#64748B]"
                        }`}
                      >
                        Offline (Cash)
                      </button>
                    </div>
                    {payChoice === "upi" && (
                      <input
                        value={upiRef}
                        onChange={(e) => setUpiRef(e.target.value)}
                        placeholder="Enter UPI Ref / UTR (optional)"
                        className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 font-mono text-xs"
                      />
                    )}
                    <button
                      onClick={() => {
                        submitPatientPayment(payApt.id, payChoice, upiRef);
                        setPayModalOpen(false);
                      }}
                      className="w-full rounded-lg bg-[#0F766E] py-2.5 font-semibold text-white hover:bg-[#115E59]"
                    >
                      Submit {payChoice === "upi" ? "UPI Payment" : "Cash Selection"}
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[480px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]">
                      <th className="px-3 py-2.5 font-medium">Invoice ID</th>
                      <th className="px-3 py-2.5 font-medium">Date</th>
                      <th className="px-3 py-2.5 font-medium">Amount</th>
                      <th className="px-3 py-2.5 font-medium">Status</th>
                      <th className="px-3 py-2.5 text-right font-medium">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F5F9]">
                    {myAppointments.map((apt) => {
                      const amt = calcAppointmentTotal(
                        apt.consultationFee,
                        apt.charges,
                        apt.medicines,
                        patient.plan === "paid"
                      ).grandTotal;
                      return (
                        <tr key={apt.id}>
                          <td className="px-3 py-3 font-mono font-semibold text-[#0F172A]">
                            {apt.appointmentNumber}
                          </td>
                          <td className="tabular-nums px-3 py-3 text-[#64748B]">
                            {apt.date}
                          </td>
                          <td className="tabular-nums px-3 py-3 font-semibold text-[#0F172A]">
                            {formatINR(amt)}
                          </td>
                          <td className="px-3 py-3">
                            <StatusPill status={apt.paymentStatus} />
                          </td>
                          <td className="px-3 py-3 text-right">
                            <div className="inline-flex items-center gap-2.5">
                              {apt.paymentStatus !== "paid" && (
                                <button
                                  onClick={() => {
                                    setPayAptId(apt.id);
                                    setPayModalOpen(true);
                                  }}
                                  className="font-semibold text-[#0F766E] hover:underline"
                                >
                                  Pay
                                </button>
                              )}
                              <button
                                onClick={() => {
                                  setInvoiceAptId(apt.id);
                                  setInvoiceOpen(true);
                                }}
                                className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:underline"
                              >
                                <FileText className="h-3.5 w-3.5" />
                                Download Invoice
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Right Sidebar: Book New Appointment + Patient Profile */}
          <div className="min-w-0 space-y-6 lg:col-span-4">
            <form
              onSubmit={handleBook}
              className="space-y-4 rounded-xl border border-[#E2E8F0] bg-white p-5"
            >
              <h2 className="text-[18px] font-semibold text-[#0F172A]">
                Book New Appointment
              </h2>

              <div>
                <label className="text-xs font-medium text-[#64748B]">
                  Department
                </label>
                <select
                  value={dept}
                  onChange={(e) => setDept(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-xs focus:border-[#2563EB] focus:outline-none"
                >
                  <option>General Medicine</option>
                  <option>Cardiology</option>
                  <option>Pediatrics</option>
                  <option>Orthopedics</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-[#64748B]">
                  Doctor
                </label>
                <select
                  value={doctorId}
                  onChange={(e) => setDoctorId(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-xs focus:border-[#2563EB] focus:outline-none"
                >
                  {state.doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({formatINR(d.consultationFee)})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-[#64748B]">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-xs tabular-nums focus:border-[#2563EB] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-[#64748B]">
                  Available Time Slots (24-hr)
                </label>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {TIME_SLOTS.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setSlot(t)}
                      className={`tabular-nums rounded-lg border py-2 text-xs font-semibold transition ${
                        slot === t
                          ? "border-[#2563EB] bg-[#EFF6FF] text-[#1E40AF]"
                          : "border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F8FAFC]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#2563EB] py-2.5 text-xs font-semibold text-white hover:bg-[#1E40AF]"
              >
                Confirm Appointment
              </button>
            </form>

            {/* Patient Profile */}
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-[16px] font-semibold text-[#0F172A]">
                  Patient Profile
                </h2>
                <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#1E40AF]">
                  {patient.plan === "paid" ? "Paid Member" : "Free Plan"}
                </span>
              </div>
              <dl className="mt-4 space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <dt className="text-[#64748B]">Patient ID</dt>
                  <dd className="font-mono font-semibold text-[#0F172A]">
                    {patientCode}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#64748B]">Age / Gender</dt>
                  <dd className="font-semibold text-[#0F172A]">
                    {patient.age} yrs · {patient.gender}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#64748B]">Mobile</dt>
                  <dd className="tabular-nums font-semibold text-[#0F172A]">
                    {patient.phone}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#64748B]">Clinic Desk</dt>
                  <dd className="tabular-nums font-semibold text-[#0F172A]">
                    {state.settings.clinicPhone}
                  </dd>
                </div>
              </dl>

              {patient.plan === "free" ? (
                <div className="mt-4 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-3.5 text-xs">
                  <div className="font-semibold text-[#1E40AF]">
                    Upgrade to Paid Membership —{" "}
                    {formatINR(state.settings.paidMembershipPrice)}/mo
                  </div>
                  <p className="mt-1 text-[#475569]">
                    Unlock <strong>10% off medicines</strong> and{" "}
                    <strong>₹0 consultation</strong> for a referred friend.
                  </p>
                  <button
                    onClick={() => upgradePatientPlan(patient.id)}
                    className="mt-2.5 w-full rounded-lg bg-[#2563EB] py-2 font-semibold text-white hover:bg-[#1E40AF]"
                  >
                    Activate Paid Membership
                  </button>
                </div>
              ) : (
                <div className="mt-4 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-3 text-xs text-[#15803D]">
                  <strong>Paid Member Active</strong> · 10% medicine discount &amp;
                  ₹0 friend referral unlocked
                  {patient.memberExpiresAt && (
                    <div className="mt-0.5 text-[11px]">
                      Valid till {patient.memberExpiresAt}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {invoiceApt && (
        <InvoiceModal
          open={invoiceOpen}
          onClose={() => setInvoiceOpen(false)}
          appointment={invoiceApt}
          patient={patient}
          doctor={state.doctors.find((d) => d.id === invoiceApt.doctorId)}
          settings={state.settings}
        />
      )}
    </div>
  );
}
