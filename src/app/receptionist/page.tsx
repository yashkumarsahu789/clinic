"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeftRight,
  Bell,
  Calendar,
  CreditCard,
  LayoutGrid,
  ListOrdered,
  Package,
  Plus,
  Search,
  Siren,
  UserPlus,
  X,
} from "lucide-react";
import { useClinic } from "@/context/ClinicContext";
import { ArogyaLogo } from "@/components/ArogyaLogo";
import { StatusPill } from "@/components/StatusPill";
import { InvoiceModal } from "@/components/InvoiceModal";
import { calcAppointmentTotal, formatINR } from "@/lib/format";
import { Appointment } from "@/types/clinic";
import { TODAY } from "@/data/mockData";

const SIDEBAR_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "queue", label: "Queue Management", icon: ListOrdered },
  { id: "appointments", label: "Appointments", icon: Calendar },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "referrals", label: "Referrals", icon: ArrowLeftRight },
  { id: "inventory", label: "Inventory", icon: Package },
];

export default function ReceptionistPanelPage() {
  const {
    state,
    bookAppointment,
    verifyAppointment,
    setAppointmentStatus,
    toggleMemberReferral,
    markPaymentPaid,
    bookFromFollowUpRequest,
  } = useClinic();
  const router = useRouter();

  const [activeNav, setActiveNav] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [walkinOpen, setWalkinOpen] = useState(false);
  const [invoiceApt, setInvoiceApt] = useState<Appointment | null>(null);

  // Walk-in modal state
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("+91 ");
  const [doctorId, setDoctorId] = useState(state.doctors[0]?.id ?? "doc-1");
  const [reason, setReason] = useState("");
  const [isReferral, setIsReferral] = useState(false);

  const waitingCount = state.appointments.filter(
    (a) => a.status === "waiting" || a.status === "pending_verification"
  ).length;
  const completedCount = state.appointments.filter(
    (a) => a.status === "completed"
  ).length;
  const pendingTotal = state.appointments.reduce((sum, a) => {
    if (a.paymentStatus === "paid") return sum;
    const p = state.patients.find((pt) => pt.id === a.patientId);
    return (
      sum +
      calcAppointmentTotal(
        a.consultationFee,
        a.charges,
        a.medicines,
        p?.plan === "paid"
      ).grandTotal
    );
  }, 0);

  const lowStockMeds = state.medicines.filter(
    (m) => m.stock <= m.lowStockThreshold
  );

  const filteredAppointments = state.appointments.filter((a) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      a.patientName.toLowerCase().includes(q) ||
      a.patientPhone.toLowerCase().includes(q) ||
      a.appointmentNumber.toLowerCase().includes(q)
    );
  });

  const handleWalkIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) return;
    bookAppointment({
      patientName,
      patientPhone,
      doctorId,
      date: TODAY,
      slot: "11:00",
      reason: reason || "Walk-in Consultation",
      source: "walkin",
      isMemberReferral: isReferral,
      referredByMemberName: isReferral ? "Aarav Mehta" : undefined,
      status: "waiting",
      paymentMethod: "cash",
    });
    setPatientName("");
    setPatientPhone("+91 ");
    setReason("");
    setIsReferral(false);
    setWalkinOpen(false);
  };

  const scrollToSection = (navId: string) => {
    setActiveNav(navId);
    const map: Record<string, string> = {
      overview: "reception-kpis",
      queue: "tour-reception-walkin",
      appointments: "tour-reception-walkin",
      billing: "tour-reception-payments",
      referrals: "reception-referrals",
      inventory: "reception-inventory",
    };
    const el = document.getElementById(map[navId] ?? "reception-kpis");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* Desktop Left Sidebar (240px) */}
      <aside className="hidden w-60 shrink-0 flex-col border-r border-[#E2E8F0] bg-white lg:flex">
        <div className="flex h-16 items-center border-b border-[#E2E8F0] px-5">
          <ArogyaLogo subtitle="Reception Desk" />
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium transition ${
                  active
                    ? "bg-[#EFF6FF] font-semibold text-[#2563EB]"
                    : "text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
        <div className="border-t border-[#E2E8F0] p-3">
          <button
            onClick={() => router.push("/staff-login")}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
          >
            <ArrowLeftRight className="h-4 w-4" />
            Switch Role
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-[#E2E8F0] bg-white px-4 sm:px-6">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div className="lg:hidden">
              <ArogyaLogo subtitle="" />
            </div>
            <div className="relative hidden max-w-sm flex-1 sm:block">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#64748B]" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search patient by Name, ID, or +91 mobile..."
                className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-2 pl-9 pr-3 text-xs focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs tabular-nums text-[#64748B] md:inline-flex">
              25/12/2026
            </span>
            <Link
              href="/emergency"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#B91C1C] px-3 py-2 text-xs font-semibold text-white hover:bg-[#991B1B]"
            >
              <Siren className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Emergency</span>
            </Link>
            <button
              aria-label="Alerts"
              className="relative rounded-lg border border-[#E2E8F0] p-2 text-[#64748B]"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#DC2626] text-[10px] font-bold text-white">
                {lowStockMeds.length + state.emergencyCalls.length}
              </span>
            </button>
            <button
              onClick={() => router.push("/staff-login")}
              title="Switch Role"
              className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] lg:hidden"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
            </button>
            <div className="flex items-center gap-2 text-xs">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F0FDFA] font-bold text-[#0F766E]">
                KR
              </span>
              <div className="hidden leading-tight sm:block">
                <div className="font-semibold text-[#0F172A]">Kavita Rao</div>
                <div className="text-[10px] text-[#64748B]">Receptionist</div>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile/Tablet Quick Search & Navigation Strip */}
        <div className="space-y-2 border-b border-[#E2E8F0] bg-white px-4 py-2.5 lg:hidden">
          <div className="relative sm:hidden">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#64748B]" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Name, ID, or +91..."
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-2 pl-8 pr-3 text-xs focus:border-[#2563EB] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="flex gap-1.5 overflow-x-auto">
            {SIDEBAR_ITEMS.map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#EFF6FF] text-[#2563EB]"
                      : "text-[#64748B] hover:bg-[#F1F5F9]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <main className="space-y-6 p-4 pb-24 sm:p-6 sm:pb-24">
          {/* Page Header + Action Buttons */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-[24px] font-bold text-[#0F172A]">
                Reception Operations
              </h1>
              <p className="text-xs text-[#64748B]">
                Manage check-ins, live tokens, appointments, and front-desk
                billing.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setWalkinOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
              >
                <UserPlus className="h-3.5 w-3.5" />
                + Register Patient
              </button>
              <button
                onClick={() => setWalkinOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9]"
              >
                <Plus className="h-3.5 w-3.5" />
                Walk-in Registration
              </button>
              <button
                onClick={() => setWalkinOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#115E59]"
              >
                Generate Token
              </button>
            </div>
          </div>

          {/* 5 KPI Cards */}
          <section
            id="reception-kpis"
            className="grid scroll-mt-24 grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
          >
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="text-xs text-[#64748B]">Total Patients Today</div>
              <div className="tabular-nums mt-1 text-2xl font-bold text-[#0F172A]">
                {45 + state.patients.length}
              </div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="text-xs text-[#64748B]">Appointments Today</div>
              <div className="tabular-nums mt-1 text-2xl font-bold text-[#0F172A]">
                {39 + state.appointments.length}
              </div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="text-xs text-[#64748B]">Waiting Patients</div>
              <div className="tabular-nums mt-1 text-2xl font-bold text-[#EA580C]">
                {waitingCount + 5}
              </div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="text-xs text-[#64748B]">
                Completed Consultations
              </div>
              <div className="tabular-nums mt-1 text-2xl font-bold text-[#16A34A]">
                {completedCount + 31}
              </div>
            </div>
            <div className="col-span-2 rounded-xl border border-[#E2E8F0] bg-white p-4 sm:col-span-1">
              <div className="text-xs text-[#64748B]">Pending Payments</div>
              <div className="tabular-nums mt-1 text-2xl font-bold text-[#EA580C]">
                {formatINR(pendingTotal)}
              </div>
            </div>
          </section>

          {/* Live Patient Queue */}
          <section
            id="tour-reception-walkin"
            className="rounded-xl border border-[#E2E8F0] bg-white p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[18px] font-semibold text-[#0F172A]">
                Live Patient Queue
              </h2>
              <span className="text-xs text-[#64748B]">
                Unique tokens per clinic day · 25/12/2026
              </span>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]">
                    <th className="px-3 py-2.5 font-medium">Token</th>
                    <th className="px-3 py-2.5 font-medium">Patient Name</th>
                    <th className="px-3 py-2.5 font-medium">Doctor</th>
                    <th className="px-3 py-2.5 font-medium">Appt. Time</th>
                    <th className="px-3 py-2.5 font-medium">Referral</th>
                    <th className="px-3 py-2.5 font-medium">Queue Status</th>
                    <th className="px-3 py-2.5 text-right font-medium">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9]">
                  {filteredAppointments.map((apt) => (
                    <tr key={apt.id}>
                      <td className="px-3 py-3 font-mono font-bold text-[#0F172A]">
                        A-{apt.queueNumber}
                      </td>
                      <td className="px-3 py-3 font-semibold text-[#0F172A]">
                        {apt.patientName}
                        <div className="text-[10px] font-normal uppercase text-[#64748B]">
                          {apt.source}
                        </div>
                      </td>
                      <td className="px-3 py-3 text-[#64748B]">
                        {apt.doctorName}
                      </td>
                      <td className="tabular-nums px-3 py-3 text-[#0F172A]">
                        {apt.slot}
                      </td>
                      <td className="px-3 py-3">
                        <button
                          onClick={() => toggleMemberReferral(apt.id)}
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                            apt.isMemberReferral
                              ? "bg-[#F5F3FF] text-[#6D28D9]"
                              : "bg-[#F1F5F9] text-[#64748B] hover:bg-[#E2E8F0]"
                          }`}
                        >
                          {apt.isMemberReferral ? "₹0 Applied" : "Apply ₹0"}
                        </button>
                      </td>
                      <td className="px-3 py-3">
                        <StatusPill status={apt.status} />
                      </td>
                      <td className="px-3 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {apt.status === "pending_verification" ? (
                            <button
                              onClick={() => verifyAppointment(apt.id)}
                              className="rounded-lg bg-[#0F766E] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#115E59]"
                            >
                              Check In
                            </button>
                          ) : apt.status === "waiting" ? (
                            <button
                              onClick={() =>
                                setAppointmentStatus(apt.id, "in_consultation")
                              }
                              className="rounded-lg bg-[#2563EB] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#1E40AF]"
                            >
                              In Consultation
                            </button>
                          ) : null}
                          <button
                            onClick={() => setInvoiceApt(apt)}
                            className="rounded-lg border border-[#E2E8F0] px-2.5 py-1 text-[11px] font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
                          >
                            View
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Bottom Grid: Billing + Referrals & Inventory Alerts */}
          <section
            id="tour-reception-payments"
            className="grid gap-6 lg:grid-cols-12"
          >
            {/* Front-Desk Billing */}
            <div className="min-w-0 rounded-xl border border-[#E2E8F0] bg-white p-5 lg:col-span-7">
              <div className="flex items-center justify-between">
                <h2 className="text-[18px] font-semibold text-[#0F172A]">
                  Front-Desk Billing
                </h2>
                <span className="text-xs text-[#64748B]">
                  Auditable billing log
                </span>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[480px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]">
                      <th className="px-3 py-2 font-medium">Patient</th>
                      <th className="px-3 py-2 font-medium">Invoice</th>
                      <th className="px-3 py-2 font-medium">Total</th>
                      <th className="px-3 py-2 font-medium">Status</th>
                      <th className="px-3 py-2 text-right font-medium">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F5F9]">
                    {state.appointments.map((apt) => {
                      const pat = state.patients.find(
                        (p) => p.id === apt.patientId
                      );
                      const amt = calcAppointmentTotal(
                        apt.consultationFee,
                        apt.charges,
                        apt.medicines,
                        pat?.plan === "paid"
                      ).grandTotal;
                      return (
                        <tr key={apt.id}>
                          <td className="px-3 py-3 font-semibold text-[#0F172A]">
                            {apt.patientName}
                          </td>
                          <td className="px-3 py-3 font-mono text-[#64748B]">
                            {apt.appointmentNumber}
                          </td>
                          <td className="tabular-nums px-3 py-3 font-bold text-[#0F172A]">
                            {formatINR(amt)}
                          </td>
                          <td className="px-3 py-3">
                            <StatusPill status={apt.paymentStatus} />
                          </td>
                          <td className="px-3 py-3 text-right">
                            <div className="inline-flex items-center gap-2">
                              {apt.paymentStatus !== "paid" && (
                                <button
                                  onClick={() => markPaymentPaid(apt.id)}
                                  className="font-semibold text-[#2563EB] hover:underline"
                                >
                                  Record Payment
                                </button>
                              )}
                              <button
                                onClick={() => setInvoiceApt(apt)}
                                className="text-[#64748B] hover:text-[#0F172A]"
                              >
                                Print
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right: Referral Management + Pharmacy Inventory Alerts */}
            <div className="min-w-0 space-y-6 lg:col-span-5">
              <div
                id="reception-referrals"
                className="scroll-mt-24 rounded-xl border border-[#E2E8F0] bg-white p-5"
              >
                <h2 className="text-[18px] font-semibold text-[#0F172A]">
                  Referral Management
                </h2>
                <div className="mt-3 space-y-2.5">
                  {state.followUpRequests.map((req) => (
                    <div
                      key={req.id}
                      className="rounded-xl border border-[#DDD6FE] bg-[#F5F3FF] p-3.5 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[#0F172A]">
                          {req.patientName}
                        </span>
                        <StatusPill
                          status={req.status === "booked" ? "booked" : "referred"}
                        />
                      </div>
                      <p className="mt-1 text-[#6D28D9]">
                        To: <strong>{req.doctorName}</strong>
                      </p>
                      <p className="mt-0.5 text-[#64748B]">
                        Reason: {req.reason}
                      </p>
                      {req.status === "pending" && (
                        <button
                          onClick={() => bookFromFollowUpRequest(req.id)}
                          className="mt-2 rounded-lg bg-[#7C3AED] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#6D28D9]"
                        >
                          Confirm Referral Slot
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div
                id="reception-inventory"
                className="scroll-mt-24 rounded-xl border border-[#E2E8F0] bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-[18px] font-semibold text-[#0F172A]">
                    Pharmacy Inventory Alerts
                  </h2>
                  <span className="rounded-full bg-[#FEF2F2] px-2.5 py-0.5 text-[11px] font-semibold text-[#B91C1C]">
                    {lowStockMeds.length} Alerts
                  </span>
                </div>
                <div className="mt-3 divide-y divide-[#F1F5F9]">
                  {lowStockMeds.map((m) => (
                    <div
                      key={m.id}
                      className="flex items-center justify-between gap-2 py-2.5 text-xs"
                    >
                      <div>
                        <div className="font-semibold text-[#0F172A]">
                          {m.name}
                        </div>
                        <div className="tabular-nums text-[11px] text-[#64748B]">
                          Avail: {m.stock} · Min: {m.lowStockThreshold}
                        </div>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                          m.stock === 0
                            ? "bg-[#FEF2F2] text-[#B91C1C]"
                            : "bg-[#FFFBEB] text-[#B45309]"
                        }`}
                      >
                        {m.stock === 0 ? "Out of Stock" : "Low Stock"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Walk-in Registration Modal */}
      {walkinOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/50 p-4">
          <form
            onSubmit={handleWalkIn}
            className="shadow-modal w-full max-w-md space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0F172A]">
                Walk-in Patient &amp; Token
              </h2>
              <button
                type="button"
                onClick={() => setWalkinOpen(false)}
                className="rounded-lg p-1 text-[#64748B] hover:bg-[#F1F5F9]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <input
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              required
              placeholder="Patient Full Name"
              className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-xs"
            />
            <input
              value={patientPhone}
              onChange={(e) => setPatientPhone(e.target.value)}
              required
              placeholder="+91 Mobile Number"
              className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-xs tabular-nums"
            />
            <select
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-xs"
            >
              {state.doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({formatINR(d.consultationFee)})
                </option>
              ))}
            </select>
            <input
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Chief complaint / reason"
              className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-xs"
            />
            <label className="flex items-center gap-2 rounded-lg border border-[#DDD6FE] bg-[#F5F3FF] p-3 text-xs text-[#6D28D9]">
              <input
                type="checkbox"
                checked={isReferral}
                onChange={(e) => setIsReferral(e.target.checked)}
              />
              <span>
                <strong>Paid Member Referral</strong> — apply ₹0 consultation
                fee
              </span>
            </label>
            <button
              type="submit"
              className="w-full rounded-lg bg-[#2563EB] py-2.5 text-xs font-semibold text-white hover:bg-[#1E40AF]"
            >
              Register &amp; Generate Live Token
            </button>
          </form>
        </div>
      )}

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
