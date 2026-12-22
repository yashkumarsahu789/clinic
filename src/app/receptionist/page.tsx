"use client";

import React, { useState } from "react";
import {
  CalendarCheck2,
  CheckCircle2,
  Gift,
  PhoneCall,
  Printer,
  Search,
  UserPlus,
  WalletCards,
} from "lucide-react";
import { useClinic } from "@/context/ClinicContext";
import { StatusPill } from "@/components/StatusPill";
import { InvoiceModal } from "@/components/InvoiceModal";
import { calcAppointmentTotal, formatINR } from "@/lib/format";
import { Appointment } from "@/types/clinic";
import { TODAY } from "@/data/mockData";

export default function ReceptionistPanelPage() {
  const {
    state,
    bookAppointment,
    verifyAppointment,
    toggleMemberReferral,
    markPaymentPaid,
    logEmergencyCall,
    markEmergencyPaid,
    setEmergencyStatus,
    bookFromFollowUpRequest,
  } = useClinic();

  // Walk-in form state
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("+91 ");
  const [doctorId, setDoctorId] = useState(state.doctors[0]?.id ?? "doc-1");
  const [reason, setReason] = useState("");
  const [isReferral, setIsReferral] = useState(false);
  const [referrerName, setReferrerName] = useState("Aarav Sharma");

  // Emergency call log form
  const [emName, setEmName] = useState("");
  const [emPhone, setEmPhone] = useState("+91 ");
  const [emReason, setEmReason] = useState("");
  const [emDocId, setEmDocId] = useState(state.doctors[0]?.id ?? "doc-1");
  const [emUpiRef, setEmUpiRef] = useState("");

  // Search, filter & printable invoice state
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [invoiceApt, setInvoiceApt] = useState<Appointment | null>(null);

  const handleWalkIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) return;
    bookAppointment({
      patientName,
      patientPhone,
      doctorId,
      date: TODAY,
      slot: "Walk-in",
      reason: reason || "Walk-in Consultation",
      source: "walkin",
      isMemberReferral: isReferral,
      referredByMemberName: isReferral ? referrerName : undefined,
      status: "waiting",
      paymentMethod: "cash",
    });
    setPatientName("");
    setPatientPhone("+91 ");
    setReason("");
    setIsReferral(false);
  };

  const handleEmergencySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emName.trim()) return;
    logEmergencyCall({
      callerName: emName,
      phone: emPhone,
      reason: emReason || "Urgent consultation call",
      assignedDoctorId: emDocId,
      upiRef: emUpiRef,
    });
    setEmName("");
    setEmPhone("+91 ");
    setEmReason("");
    setEmUpiRef("");
  };

  const pendingVerification = state.appointments.filter(
    (a) => a.status === "pending_verification"
  );
  const pendingFollowUps = state.followUpRequests.filter(
    (r) => r.status === "pending"
  );

  const filteredAppointments = state.appointments.filter((apt) => {
    const matchesStatus =
      statusFilter === "all" || apt.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      apt.patientName.toLowerCase().includes(q) ||
      apt.patientPhone.toLowerCase().includes(q) ||
      apt.appointmentNumber.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
              Receptionist Desk
            </h1>
            <p className="text-xs text-slate-500">
              Unified walk-in & online queue, Paid Member Referral (₹0), payment
              verification & emergency calls.
            </p>
          </div>
          <div className="flex gap-2 text-xs font-semibold">
            <span className="rounded-xl bg-amber-50 px-3 py-1.5 text-amber-800 ring-1 ring-amber-200">
              {pendingVerification.length} Online to Verify
            </span>
            <span className="rounded-xl bg-sky-50 px-3 py-1.5 text-sky-800 ring-1 ring-sky-200">
              {pendingFollowUps.length} Follow-up Requests
            </span>
          </div>
        </div>
      </div>

      {/* Walk-in & Online Verification */}
      <section
        id="tour-reception-walkin"
        className="grid gap-5 lg:grid-cols-12"
      >
        {/* Walk-in Form */}
        <form
          onSubmit={handleWalkIn}
          className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5"
        >
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <UserPlus className="h-4 w-4 text-teal-600" />
            Register Walk-in Patient
          </h2>
          <p className="text-xs text-slate-500">
            Same unified queue form as online bookings — generates Queue # &
            Appointment #.
          </p>

          <input
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            required
            placeholder="Patient Full Name"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs focus:border-teal-500 focus:outline-none"
          />
          <input
            value={patientPhone}
            onChange={(e) => setPatientPhone(e.target.value)}
            required
            placeholder="Phone Number"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs focus:border-teal-500 focus:outline-none"
          />
          <select
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs focus:border-teal-500 focus:outline-none"
          >
            {state.doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} — {formatINR(d.consultationFee)}
              </option>
            ))}
          </select>
          <input
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Reason / symptoms"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs focus:border-teal-500 focus:outline-none"
          />

          <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs">
            <input
              type="checkbox"
              checked={isReferral}
              onChange={(e) => setIsReferral(e.target.checked)}
              className="mt-0.5 rounded border-emerald-400 text-emerald-600"
            />
            <div>
              <span className="flex items-center gap-1 font-bold text-emerald-900">
                <Gift className="h-3.5 w-3.5" />
                Paid Member Referral (₹0 Consultation Fee)
              </span>
              <span className="text-emerald-700">
                Check when a Paid Member accompanies a new customer.
              </span>
            </div>
          </label>

          {isReferral && (
            <input
              value={referrerName}
              onChange={(e) => setReferrerName(e.target.value)}
              placeholder="Accompanying Paid Member Name"
              className="w-full rounded-xl border border-emerald-300 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none"
            />
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-teal-600 py-2.5 text-xs font-semibold text-white hover:bg-teal-700"
          >
            Add Walk-in to Live Queue
          </button>
        </form>

        {/* Online Verification + Unified Queue Table */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <CheckCircle2 className="h-4 w-4 text-teal-600" />
              Today&apos;s Queue & Online Verification
            </h2>
            <div className="relative w-full sm:w-56">
              <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, phone, APT..."
                className="w-full rounded-lg border border-slate-300 bg-slate-50 py-1.5 pl-8 pr-2.5 text-xs focus:border-teal-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {[
              { id: "all", label: "All" },
              { id: "pending_verification", label: "To Verify" },
              { id: "waiting", label: "Waiting" },
              { id: "in_consultation", label: "In Cabin" },
              { id: "completed", label: "Completed" },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setStatusFilter(f.id)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                  statusFilter === f.id
                    ? "bg-teal-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-3">Q# / Apt</th>
                  <th className="py-2 pr-3">Patient</th>
                  <th className="py-2 pr-3">Doctor</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2 pr-3">Referral</th>
                  <th className="py-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAppointments.map((apt) => (
                  <tr key={apt.id}>
                    <td className="py-3 pr-3 font-mono font-semibold text-slate-900">
                      #{apt.queueNumber}
                      <div className="text-[10px] font-normal text-slate-400">
                        {apt.appointmentNumber}
                      </div>
                    </td>
                    <td className="py-3 pr-3">
                      <div className="font-semibold text-slate-900">
                        {apt.patientName}
                      </div>
                      <div className="text-[10px] uppercase text-slate-400">
                        {apt.source}
                      </div>
                    </td>
                    <td className="py-3 pr-3 text-slate-600">
                      {apt.doctorName}
                    </td>
                    <td className="py-3 pr-3">
                      <StatusPill status={apt.status} />
                    </td>
                    <td className="py-3 pr-3">
                      <button
                        onClick={() => toggleMemberReferral(apt.id)}
                        className={`rounded-lg px-2 py-1 text-[10px] font-semibold ${
                          apt.isMemberReferral
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        {apt.isMemberReferral ? "₹0 Applied" : "Apply ₹0"}
                      </button>
                    </td>
                    <td className="py-3 text-right">
                      {apt.status === "pending_verification" ? (
                        <button
                          onClick={() => verifyAppointment(apt.id)}
                          className="rounded-lg bg-teal-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-teal-700"
                        >
                          Verify
                        </button>
                      ) : (
                        <span className="text-[11px] text-slate-400">OK</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Payments, Emergency Paid Calls & Follow-ups */}
      <section
        id="tour-reception-payments"
        className="grid gap-5 lg:grid-cols-12"
      >
        {/* Payment Verification */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <WalletCards className="h-4 w-4 text-teal-600" />
            Payment Verification (UPI / Cash)
          </h2>
          <div className="mt-4 space-y-2.5">
            {state.appointments.map((apt) => {
              const pat = state.patients.find((p) => p.id === apt.patientId);
              const total = calcAppointmentTotal(
                apt.consultationFee,
                apt.charges,
                apt.medicines,
                pat?.plan === "paid"
              ).grandTotal;

              return (
                <div
                  key={apt.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-xs"
                >
                  <div>
                    <div className="font-bold text-slate-900">
                      {apt.patientName} · {apt.appointmentNumber}
                    </div>
                    <div className="text-slate-500">
                      Total: <strong className="text-slate-800">{formatINR(total)}</strong> · Method:{" "}
                      <span className="uppercase">{apt.paymentMethod}</span>
                      {apt.upiRef && (
                        <span className="ml-1 font-mono text-[10px]">
                          ({apt.upiRef})
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => setInvoiceApt(apt)}
                      title="Print receipt slip"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-teal-500 hover:text-teal-700"
                    >
                      <Printer className="h-3 w-3" />
                      Slip
                    </button>
                    <StatusPill status={apt.paymentStatus} />
                    {apt.paymentStatus !== "paid" && (
                      <button
                        onClick={() => markPaymentPaid(apt.id)}
                        className="rounded-lg bg-emerald-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-emerald-700"
                      >
                        Verify & Mark Paid
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Emergency Paid Calls + Doctor Follow-up Requests */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <PhoneCall className="h-4 w-4 text-rose-600" />
              Emergency Paid Call Log
            </h2>
            <form onSubmit={handleEmergencySubmit} className="mt-3 space-y-2">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  value={emName}
                  onChange={(e) => setEmName(e.target.value)}
                  required
                  placeholder="Caller Name"
                  className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                />
                <input
                  value={emPhone}
                  onChange={(e) => setEmPhone(e.target.value)}
                  required
                  placeholder="Phone"
                  className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                />
              </div>
              <input
                value={emReason}
                onChange={(e) => setEmReason(e.target.value)}
                placeholder="Urgent issue description"
                className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
              />
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <select
                  value={emDocId}
                  onChange={(e) => setEmDocId(e.target.value)}
                  className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                >
                  {state.doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
                <input
                  value={emUpiRef}
                  onChange={(e) => setEmUpiRef(e.target.value)}
                  placeholder="UPI Ref (optional)"
                  className="rounded-lg border border-slate-300 px-2.5 py-1.5 font-mono text-xs"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-rose-600 py-2 text-xs font-semibold text-white hover:bg-rose-700"
              >
                Log Emergency Call ({formatINR(state.settings.emergencyCallFee)})
              </button>
            </form>

            <div className="mt-4 space-y-2">
              {state.emergencyCalls.map((call) => (
                <div
                  key={call.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-slate-900">
                      {call.callerName} ({call.phone})
                    </span>
                    <StatusPill status={call.paymentStatus} />
                  </div>
                  <p className="mt-1 text-slate-600">{call.reason}</p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-slate-400">
                      {call.upiRef} · {call.callStatus}
                    </span>
                    {call.paymentStatus !== "paid" ? (
                      <button
                        onClick={() => markEmergencyPaid(call.id)}
                        className="rounded-lg bg-emerald-600 px-2.5 py-1 text-[10px] font-semibold text-white hover:bg-emerald-700"
                      >
                        Mark Paid & Connect
                      </button>
                    ) : call.callStatus === "connected" ? (
                      <button
                        onClick={() => setEmergencyStatus(call.id, "completed")}
                        className="rounded-lg bg-slate-800 px-2.5 py-1 text-[10px] font-semibold text-white hover:bg-slate-900"
                      >
                        Complete Call
                      </button>
                    ) : (
                      <StatusPill status="completed" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <CalendarCheck2 className="h-4 w-4 text-teal-600" />
              Doctor Follow-up Requests
            </h2>
            <div className="mt-3 space-y-2">
              {state.followUpRequests.map((req) => (
                <div
                  key={req.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs"
                >
                  <div>
                    <div className="font-bold text-slate-900">
                      {req.patientName} → {req.doctorName}
                    </div>
                    <div className="text-slate-500">
                      Suggested: {req.suggestedDate} · {req.reason}
                    </div>
                  </div>
                  {req.status === "pending" ? (
                    <button
                      onClick={() => bookFromFollowUpRequest(req.id)}
                      className="shrink-0 rounded-lg bg-teal-600 px-2.5 py-1 text-[10px] font-semibold text-white hover:bg-teal-700"
                    >
                      Book Now
                    </button>
                  ) : (
                    <StatusPill status="booked" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {invoiceApt && (
        <InvoiceModal
          open={Boolean(invoiceApt)}
          onClose={() => setInvoiceApt(null)}
          appointment={invoiceApt}
          patient={state.patients.find((p) => p.id === invoiceApt.patientId)}
          doctor={state.doctors.find((d) => d.id === invoiceApt.doctorId)}
          settings={state.settings}
        />
      )}
    </div>
  );
}
