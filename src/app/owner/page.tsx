"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeftRight,
  BarChart3,
  CreditCard,
  LayoutGrid,
  Package,
  Plus,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";
import { useClinic } from "@/context/ClinicContext";
import { ArogyaLogo } from "@/components/ArogyaLogo";
import { StatusPill } from "@/components/StatusPill";
import { OwnerAnalytics } from "@/components/OwnerAnalytics";
import { DoctorWorkspace } from "@/components/DoctorWorkspace";
import { calcAppointmentTotal, formatINR } from "@/lib/format";
import { StaffMember } from "@/types/clinic";

const SIDEBAR_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "reports", label: "Financial Reports", icon: BarChart3 },
  { id: "staff", label: "Staff & Doctors", icon: Users },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "inventory", label: "Inventory", icon: Package },
  { id: "audit", label: "Audit Logs", icon: ShieldCheck },
];

export default function OwnerPanelPage() {
  const {
    state,
    loginAsRole,
    switchOwnerView,
    createStaffMember,
    toggleStaffActive,
    markStaffPaid,
    updateMedicineStock,
  } = useClinic();
  const router = useRouter();

  const [activeNav, setActiveNav] = useState("overview");
  const [range, setRange] = useState<"today" | "week" | "month">("month");
  const [showAddStaff, setShowAddStaff] = useState(false);
  const [staffName, setStaffName] = useState("");
  const [staffRole, setStaffRole] =
    useState<StaffMember["role"]>("receptionist");
  const [staffSalary, setStaffSalary] = useState("30000");

  const isOwnerDoctor = state.currentUser?.role === "owner_doctor";
  const activeView = isOwnerDoctor
    ? state.currentUser?.activeView ?? "owner"
    : "owner";

  const todayRevenue = state.appointments.reduce((sum, a) => {
    if (a.paymentStatus !== "paid") return sum;
    const pat = state.patients.find((p) => p.id === a.patientId);
    return (
      sum +
      calcAppointmentTotal(
        a.consultationFee,
        a.charges,
        a.medicines,
        pat?.plan === "paid"
      ).grandTotal
    );
  }, 0);

  const lowStockCount = state.medicines.filter(
    (m) => m.stock > 0 && m.stock <= m.lowStockThreshold
  ).length;
  const outOfStockCount = state.medicines.filter((m) => m.stock === 0).length;

  const pendingRevenue = state.appointments.reduce((sum, a) => {
    if (a.paymentStatus === "paid") return sum;
    const pat = state.patients.find((p) => p.id === a.patientId);
    return (
      sum +
      calcAppointmentTotal(
        a.consultationFee,
        a.charges,
        a.medicines,
        pat?.plan === "paid"
      ).grandTotal
    );
  }, 0);
  const completedCount = state.appointments.filter(
    (a) => a.status === "completed"
  ).length;
  const waitingCount = state.appointments.filter(
    (a) => a.status === "waiting" || a.status === "pending_verification"
  ).length;
  const completionPct = state.appointments.length
    ? Math.round((completedCount / state.appointments.length) * 100)
    : 0;
  const pendingInvoices = state.appointments.filter(
    (a) => a.paymentStatus !== "paid"
  ).length;

  const kpiRevenue = todayRevenue;
  const kpiPending = pendingRevenue;
  const kpiPatients = state.patients.length;
  const rangeLabel =
    range === "today"
      ? "Today"
      : range === "week"
      ? "This Week"
      : "Monthly";

  const scrollToOwnerSection = (navId: string) => {
    setActiveNav(navId);
    const map: Record<string, string> = {
      overview: "tour-owner-overview",
      reports: "owner-analytics-section",
      staff: "tour-owner-ops",
      billing: "owner-transactions-section",
      inventory: "owner-inventory-section",
      audit: "owner-transactions-section",
    };
    const el = document.getElementById(map[navId] ?? "tour-owner-overview");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* Desktop Left Sidebar */}
      <aside className="hidden w-60 shrink-0 flex-col border-r border-[#E2E8F0] bg-white lg:flex">
        <div className="flex h-16 items-center border-b border-[#E2E8F0] px-5">
          <ArogyaLogo subtitle="Command Center" />
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToOwnerSection(item.id)}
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
        <div className="space-y-1 border-t border-[#E2E8F0] p-3">
          <button
            onClick={() => {
              if (!isOwnerDoctor) loginAsRole("owner_doctor");
              switchOwnerView(activeView === "owner" ? "doctor" : "owner");
            }}
            className="flex w-full items-center gap-2 rounded-lg bg-[#F0FDFA] px-3 py-2 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1]"
          >
            <Stethoscope className="h-4 w-4" />
            {activeView === "owner" ? "Switch to Doctor View" : "Back to Owner View"}
          </button>
          <button
            onClick={() => router.push("/staff-login")}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-[#64748B] hover:bg-[#F1F5F9]"
          >
            <ArrowLeftRight className="h-4 w-4" />
            Switch Role
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-[#E2E8F0] bg-white px-4 sm:px-6">
          <div className="min-w-0">
            <h1 className="truncate text-sm font-bold text-[#0F172A] sm:text-base">
              {state.settings.clinicName}
            </h1>
            <p className="text-[11px] text-[#64748B]">
              Executive Business Intelligence
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden rounded-lg bg-[#F1F5F9] p-1 text-xs font-semibold sm:flex">
              {(
                [
                  { id: "today", label: "Today" },
                  { id: "week", label: "This Week" },
                  { id: "month", label: "This Month" },
                ] as const
              ).map((r) => (
                <button
                  key={r.id}
                  onClick={() => setRange(r.id)}
                  className={`rounded-md px-2.5 py-1 transition ${
                    range === r.id
                      ? "bg-white text-[#0F172A] shadow-sm"
                      : "text-[#64748B]"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                if (!isOwnerDoctor) loginAsRole("owner_doctor");
                switchOwnerView(activeView === "owner" ? "doctor" : "owner");
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#F0FDFA] px-2.5 py-1.5 text-xs font-semibold text-[#0F766E] ring-1 ring-[#99F6E4] hover:bg-[#CCFBF1] lg:hidden"
            >
              <Stethoscope className="h-3.5 w-3.5" />
              <span>{activeView === "owner" ? "Doctor View" : "Owner View"}</span>
            </button>
            <button
              onClick={() => router.push("/staff-login")}
              title="Switch Role"
              className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] lg:hidden"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Role</span>
            </button>
            <div className="flex items-center gap-2 text-xs">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] font-bold text-[#1E40AF]">
                VD
              </span>
              <div className="hidden leading-tight md:block">
                <div className="font-semibold text-[#0F172A]">
                  Vikram Deshmukh
                </div>
                <div className="text-[10px] text-[#64748B]">Clinic Owner</div>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile/Tablet Horizontal Navigation Strip */}
        <div className="flex gap-1.5 overflow-x-auto border-b border-[#E2E8F0] bg-white px-4 py-2 lg:hidden">
          {SIDEBAR_ITEMS.map((item) => {
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToOwnerSection(item.id)}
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

        {activeView === "doctor" ? (
          <DoctorWorkspace doctorIdOverride="doc-1" embedded />
        ) : (
          <main className="space-y-6 p-4 pb-24 sm:p-6 sm:pb-24">
            {/* 6 Executive KPIs */}
            <section
              id="tour-owner-overview"
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
            >
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5 sm:p-4">
                <div className="text-[11px] font-medium text-[#64748B]">
                  {rangeLabel} Patients
                </div>
                <div className="tabular-nums mt-1 text-lg font-bold text-[#0F172A] sm:text-xl">
                  {kpiPatients.toLocaleString("en-IN")}
                </div>
                <div className="mt-1 text-[11px] font-medium text-[#16A34A]">
                  +12.4% MoM
                </div>
              </div>
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5 sm:p-4">
                <div className="text-[11px] font-medium text-[#64748B]">
                  Today&apos;s Appointments
                </div>
                <div className="tabular-nums mt-1 text-lg font-bold text-[#0F172A] sm:text-xl">
                  {state.appointments.length}
                </div>
                <div className="mt-1 text-[11px] text-[#64748B]">
                  {waitingCount} waiting now
                </div>
              </div>
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5 sm:p-4">
                <div className="text-[11px] font-medium text-[#64748B]">
                  {rangeLabel} Revenue
                </div>
                <div className="tabular-nums mt-1 truncate text-lg font-bold text-[#2563EB] sm:text-xl">
                  {formatINR(kpiRevenue)}
                </div>
                <div className="mt-1 text-[11px] font-medium text-[#16A34A]">
                  +9.1% vs prev
                </div>
              </div>
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5 sm:p-4">
                <div className="text-[11px] font-medium text-[#64748B]">
                  Pending Payments
                </div>
                <div className="tabular-nums mt-1 truncate text-lg font-bold text-[#EA580C] sm:text-xl">
                  {formatINR(kpiPending)}
                </div>
                <div className="mt-1 text-[11px] text-[#64748B]">
                  {pendingInvoices} invoices
                </div>
              </div>
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5 sm:p-4">
                <div className="text-[11px] font-medium text-[#64748B]">
                  Active Doctors
                </div>
                <div className="tabular-nums mt-1 text-lg font-bold text-[#0F172A] sm:text-xl">
                  {state.doctors.length}
                </div>
                <div className="mt-1 text-[11px] font-medium text-[#0F766E]">
                  {state.doctors.length} specialists
                </div>
              </div>
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5 sm:p-4">
                <div className="text-[11px] font-medium text-[#64748B]">
                  Completion Rate
                </div>
                <div className="tabular-nums mt-1 text-lg font-bold text-[#16A34A] sm:text-xl">
                  {completionPct}%
                </div>
                <div className="mt-1 text-[11px] text-[#64748B]">
                  {completedCount} completed
                </div>
              </div>
            </section>

            {/* Mobile/Tablet Date Range Switcher */}
            <div className="flex rounded-lg bg-[#F1F5F9] p-1 text-xs font-semibold sm:hidden">
              {(
                [
                  { id: "today", label: "Today" },
                  { id: "week", label: "This Week" },
                  { id: "month", label: "This Month" },
                ] as const
              ).map((r) => (
                <button
                  key={r.id}
                  onClick={() => setRange(r.id)}
                  className={`flex-1 rounded-md px-2 py-1.5 transition ${
                    range === r.id
                      ? "bg-white text-[#0F172A] shadow-sm"
                      : "text-[#64748B]"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            {/* Revenue Trend & Department Distribution */}
            <div id="owner-analytics-section" className="scroll-mt-24">
              <OwnerAnalytics
                appointments={state.appointments}
                todayRevenue={todayRevenue}
              />
            </div>

            {/* Staff & Doctor Management */}
            <section
              id="tour-owner-ops"
              className="rounded-xl border border-[#E2E8F0] bg-white p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[18px] font-semibold text-[#0F172A]">
                  Staff &amp; Doctor Management
                </h2>
                <button
                  onClick={() => setShowAddStaff(!showAddStaff)}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1E40AF]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Staff
                </button>
              </div>

              {showAddStaff && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!staffName.trim()) return;
                    createStaffMember({
                      name: staffName,
                      role: staffRole,
                      monthlySalary: Number(staffSalary) || 0,
                    });
                    setStaffName("");
                    setShowAddStaff(false);
                  }}
                  className="mt-4 grid gap-2 rounded-xl bg-[#F8FAFC] p-3 sm:grid-cols-4"
                >
                  <input
                    value={staffName}
                    onChange={(e) => setStaffName(e.target.value)}
                    placeholder="Full Name"
                    required
                    className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs"
                  />
                  <select
                    value={staffRole}
                    onChange={(e) =>
                      setStaffRole(e.target.value as StaffMember["role"])
                    }
                    className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs"
                  >
                    <option value="receptionist">Receptionist</option>
                    <option value="doctor">Doctor</option>
                    <option value="owner_doctor">Owner + Doctor</option>
                  </select>
                  <input
                    type="number"
                    value={staffSalary}
                    onChange={(e) => setStaffSalary(e.target.value)}
                    placeholder="Monthly Salary ₹"
                    className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs tabular-nums"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#0F766E] py-1.5 text-xs font-semibold text-white hover:bg-[#115E59]"
                  >
                    Issue Staff ID
                  </button>
                </form>
              )}

              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]">
                      <th className="px-3 py-2.5 font-medium">Name</th>
                      <th className="px-3 py-2.5 font-medium">Staff ID</th>
                      <th className="px-3 py-2.5 font-medium">Role</th>
                      <th className="px-3 py-2.5 font-medium">Availability</th>
                      <th className="px-3 py-2.5 font-medium">Status</th>
                      <th className="px-3 py-2.5 text-right font-medium">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F5F9]">
                    {state.staff.map((s) => (
                      <tr key={s.id}>
                        <td className="px-3 py-3 font-semibold text-[#0F172A]">
                          {s.name}
                        </td>
                        <td className="px-3 py-3 font-mono text-[#64748B]">
                          {s.staffCode}
                        </td>
                        <td className="px-3 py-3 capitalize text-[#0F172A]">
                          {s.role.replace("_", " + ")}
                        </td>
                        <td className="px-3 py-3">
                          <StatusPill status={s.attendanceToday} />
                        </td>
                        <td className="px-3 py-3">
                          <button
                            onClick={() => toggleStaffActive(s.id)}
                            className={`font-semibold ${
                              s.active ? "text-[#16A34A]" : "text-[#64748B]"
                            }`}
                          >
                            {s.active ? "Active" : "Inactive"}
                          </button>
                        </td>
                        <td className="px-3 py-3 text-right">
                          {s.monthlySalary > 0 && !s.paidThisMonth ? (
                            <button
                              onClick={() => markStaffPaid(s.id)}
                              className="font-semibold text-[#2563EB] hover:underline"
                            >
                              Pay Salary
                            </button>
                          ) : (
                            <span className="text-[#64748B]">Up to date</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Bottom Split: Recent Transactions + Security & Audit Logs */}
            <section
              id="owner-transactions-section"
              className="grid scroll-mt-24 gap-6 lg:grid-cols-12"
            >
              <div className="min-w-0 rounded-xl border border-[#E2E8F0] bg-white p-5 lg:col-span-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-[18px] font-semibold text-[#0F172A]">
                    Recent Transactions
                  </h2>
                  <span className="text-xs text-[#64748B]">
                    UPI · Card · Cash
                  </span>
                </div>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[400px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E2E8F0] text-[#64748B]">
                        <th className="py-2 pr-3 font-medium">Invoice ID</th>
                        <th className="py-2 pr-3 font-medium">Amount</th>
                        <th className="py-2 pr-3 font-medium">Method</th>
                        <th className="py-2 text-right font-medium">Status</th>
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
                            <td className="py-2.5 pr-3 font-mono font-semibold text-[#0F172A]">
                              {apt.appointmentNumber}
                            </td>
                            <td className="tabular-nums py-2.5 pr-3 font-bold text-[#0F172A]">
                              {formatINR(amt)}
                            </td>
                            <td className="py-2.5 pr-3 uppercase text-[#64748B]">
                              {apt.paymentMethod}
                            </td>
                            <td className="py-2.5 text-right">
                              <StatusPill status={apt.paymentStatus} />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="min-w-0 rounded-xl border border-[#E2E8F0] bg-white p-5 lg:col-span-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-[18px] font-semibold text-[#0F172A]">
                    Security &amp; Audit Logs
                  </h2>
                  <span className="text-xs text-[#64748B]">
                    Immutable trail
                  </span>
                </div>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[400px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E2E8F0] text-[#64748B]">
                        <th className="py-2 pr-3 font-medium">User</th>
                        <th className="py-2 pr-3 font-medium">Action</th>
                        <th className="py-2 pr-3 font-medium">Module</th>
                        <th className="py-2 text-right font-medium">Result</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F1F5F9]">
                      <tr>
                        <td className="py-2.5 pr-3 font-semibold text-[#0F172A]">
                          Dr. Ananya Sharma
                        </td>
                        <td className="py-2.5 pr-3 text-[#64748B]">
                          Updated Rx
                        </td>
                        <td className="py-2.5 pr-3 text-[#64748B]">
                          Consultation
                        </td>
                        <td className="py-2.5 text-right">
                          <span className="rounded-full bg-[#F0FDF4] px-2 py-0.5 text-[10px] font-semibold text-[#15803D]">
                            Allowed
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-3 font-semibold text-[#0F172A]">
                          Kavita Rao
                        </td>
                        <td className="py-2.5 pr-3 text-[#64748B]">
                          Viewed Invoice
                        </td>
                        <td className="py-2.5 pr-3 text-[#64748B]">Billing</td>
                        <td className="py-2.5 text-right">
                          <span className="rounded-full bg-[#F0FDF4] px-2 py-0.5 text-[10px] font-semibold text-[#15803D]">
                            Allowed
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* Pharmacy Inventory Summary Bar */}
            <section
              id="owner-inventory-section"
              className="flex scroll-mt-24 flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5"
            >
              <div className="flex flex-wrap gap-8 text-xs">
                <div>
                  <div className="text-[#64748B]">Total Inventory Items</div>
                  <div className="tabular-nums mt-0.5 text-lg font-bold text-[#0F172A]">
                    {state.medicines.length}
                  </div>
                </div>
                <div>
                  <div className="text-[#64748B]">Low Stock</div>
                  <div className="tabular-nums mt-0.5 text-lg font-bold text-[#EA580C]">
                    {lowStockCount}
                  </div>
                </div>
                <div>
                  <div className="text-[#64748B]">Out of Stock</div>
                  <div className="tabular-nums mt-0.5 text-lg font-bold text-[#DC2626]">
                    {outOfStockCount}
                  </div>
                </div>
                <div>
                  <div className="text-[#64748B]">Expiring Soon</div>
                  <div className="tabular-nums mt-0.5 text-lg font-bold text-[#0F172A]">
                    4
                  </div>
                </div>
              </div>
              <button
                onClick={() => updateMedicineStock("med-5", 25)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
              >
                <Plus className="h-3.5 w-3.5" />
                Restock Amoxicillin (+25)
              </button>
            </section>
          </main>
        )}
      </div>
    </div>
  );
}
