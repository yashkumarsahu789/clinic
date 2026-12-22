"use client";

import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  Crown,
  IndianRupee,
  Megaphone,
  Pill,
  Plus,
  Stethoscope,
  Users,
} from "lucide-react";
import { useClinic } from "@/context/ClinicContext";
import { StatusPill } from "@/components/StatusPill";
import { DoctorWorkspace } from "@/components/DoctorWorkspace";
import { OwnerAnalytics } from "@/components/OwnerAnalytics";
import { calcAppointmentTotal, formatINR } from "@/lib/format";
import { StaffMember } from "@/types/clinic";

export default function OwnerPanelPage() {
  const {
    state,
    loginAsRole,
    switchOwnerView,
    createStaffMember,
    toggleStaffActive,
    updateStaffAttendance,
    markStaffPaid,
    updateMedicineStock,
    addMedicine,
    updateSettings,
  } = useClinic();

  const isOwnerDoctor = state.currentUser?.role === "owner_doctor";
  const activeView = isOwnerDoctor
    ? state.currentUser?.activeView ?? "owner"
    : "owner";

  // Staff create state
  const [staffName, setStaffName] = useState("");
  const [staffRole, setStaffRole] =
    useState<StaffMember["role"]>("receptionist");
  const [staffSalary, setStaffSalary] = useState("25000");

  // Medicine add state
  const [medName, setMedName] = useState("");
  const [medCategory, setMedCategory] = useState("General");
  const [medPrice, setMedPrice] = useState("50");
  const [medStock, setMedStock] = useState("20");

  // Live settings edit state
  const [bannerText, setBannerText] = useState(
    state.settings.offersBannerText
  );
  const [memberPrice, setMemberPrice] = useState(
    String(state.settings.paidMembershipPrice)
  );
  const [upiId, setUpiId] = useState(state.settings.upiId);

  useEffect(() => {
    setBannerText(state.settings.offersBannerText);
    setMemberPrice(String(state.settings.paidMembershipPrice));
    setUpiId(state.settings.upiId);
  }, [
    state.settings.offersBannerText,
    state.settings.paidMembershipPrice,
    state.settings.upiId,
  ]);

  const [selectedPatientId, setSelectedPatientId] = useState(
    state.patients[0]?.id ?? ""
  );
  const inspectedPatient = state.patients.find(
    (p) => p.id === selectedPatientId
  );

  const totalRevenue = state.appointments.reduce((sum, apt) => {
    if (apt.paymentStatus !== "paid") return sum;
    const pat = state.patients.find((p) => p.id === apt.patientId);
    return (
      sum +
      calcAppointmentTotal(
        apt.consultationFee,
        apt.charges,
        apt.medicines,
        pat?.plan === "paid"
      ).grandTotal
    );
  }, 0);

  const lowStockCount = state.medicines.filter(
    (m) => m.stock <= m.lowStockThreshold
  ).length;

  return (
    <div className="space-y-6">
      {/* Top Bar with Owner + Doctor Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700 ring-1 ring-amber-200">
            <Crown className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Owner Control Center
            </h1>
            <p className="text-xs text-slate-500">
              Live clinic analytics, staff IDs, attendance, salaries, offers &
              retail medicine stock.
            </p>
          </div>
        </div>

        {/* Always show Owner + Doctor view switcher clearly in demo */}
        {isOwnerDoctor ? (
          <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
            <button
              onClick={() => switchOwnerView("owner")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                activeView === "owner"
                  ? "bg-white text-amber-700 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Crown className="h-3.5 w-3.5" />
              Owner View
            </button>
            <button
              onClick={() => switchOwnerView("doctor")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                activeView === "doctor"
                  ? "bg-white text-teal-700 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Stethoscope className="h-3.5 w-3.5" />
              Doctor View
            </button>
          </div>
        ) : (
          <button
            onClick={() => {
              loginAsRole("owner_doctor");
              switchOwnerView("doctor");
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-800 hover:bg-indigo-100"
          >
            <Stethoscope className="h-3.5 w-3.5" />
            Switch to Owner + Doctor View
          </button>
        )}
      </div>

      {activeView === "doctor" && isOwnerDoctor ? (
        <DoctorWorkspace doctorIdOverride="doc-1" />
      ) : (
        <>
          {/* Live Overview & Staff Control */}
          <section id="tour-owner-overview" className="space-y-5">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Today&apos;s Appointments</span>
                  <Users className="h-4 w-4 text-teal-600" />
                </div>
                <div className="mt-2 text-2xl font-bold text-slate-900">
                  {state.appointments.length}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Verified Paid Revenue</span>
                  <IndianRupee className="h-4 w-4 text-emerald-600" />
                </div>
                <div className="mt-2 text-2xl font-bold text-emerald-700">
                  {formatINR(totalRevenue)}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Active Staff Members</span>
                  <Crown className="h-4 w-4 text-amber-600" />
                </div>
                <div className="mt-2 text-2xl font-bold text-slate-900">
                  {state.staff.filter((s) => s.active).length} /{" "}
                  {state.staff.length}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Low Stock Medicines</span>
                  <AlertTriangle className="h-4 w-4 text-rose-600" />
                </div>
                <div className="mt-2 text-2xl font-bold text-rose-600">
                  {lowStockCount}
                </div>
              </div>
            </div>

            {/* Visual 7-Day Revenue & Booking Mix Analytics */}
            <OwnerAnalytics
              appointments={state.appointments}
              todayRevenue={totalRevenue}
            />

            <div className="grid gap-5 lg:grid-cols-12">
              {/* Patient Live & Past History Inspector */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
                <h2 className="text-base font-bold text-slate-900">
                  All Patients — Live & Past History
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {state.patients.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setSelectedPatientId(p.id)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                        selectedPatientId === p.id
                          ? "border-teal-600 bg-teal-50 text-teal-800"
                          : "border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {p.name} ({p.plan})
                    </button>
                  ))}
                </div>
                {inspectedPatient && (
                  <div className="mt-4 space-y-2 text-xs">
                    <div className="rounded-xl bg-slate-50 p-3">
                      <strong>{inspectedPatient.name}</strong> ·{" "}
                      {inspectedPatient.phone} · {inspectedPatient.age} yrs ·{" "}
                      {inspectedPatient.history.length} past visits
                    </div>
                    {inspectedPatient.history.map((h) => (
                      <div
                        key={h.id}
                        className="rounded-xl border border-slate-200 p-3"
                      >
                        <div className="flex justify-between font-semibold text-slate-900">
                          <span>
                            {h.date} — {h.doctorName}
                          </span>
                          <span className="text-teal-700">
                            {formatINR(h.totalAmount)}
                          </span>
                        </div>
                        <p className="mt-1 text-slate-600">
                          {h.complaint} → {h.diagnosis}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Create Staff ID */}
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
                }}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5"
              >
                <h2 className="text-base font-bold text-slate-900">
                  Create New Staff ID
                </h2>
                <input
                  value={staffName}
                  onChange={(e) => setStaffName(e.target.value)}
                  required
                  placeholder="Staff Full Name"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={staffRole}
                    onChange={(e) =>
                      setStaffRole(e.target.value as StaffMember["role"])
                    }
                    className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
                  >
                    <option value="receptionist">Receptionist</option>
                    <option value="doctor">Doctor</option>
                    <option value="owner_doctor">Owner + Doctor</option>
                    <option value="owner">Owner Only</option>
                  </select>
                  <input
                    type="number"
                    value={staffSalary}
                    onChange={(e) => setStaffSalary(e.target.value)}
                    placeholder="Monthly Salary ₹"
                    className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 py-2 text-xs font-semibold text-white hover:bg-teal-700"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Issue Staff ID
                </button>
              </form>
            </div>
          </section>

          {/* Attendance, Salaries, Medicine Stock & Offers Config */}
          <section id="tour-owner-ops" className="space-y-5">
            {/* Staff Attendance & Salary Table */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold text-slate-900">
                Staff Control, Attendance & Monthly Salaries
              </h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[600px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-2 pr-3">ID</th>
                      <th className="py-2 pr-3">Name & Role</th>
                      <th className="py-2 pr-3">Access</th>
                      <th className="py-2 pr-3">Attendance Today</th>
                      <th className="py-2 pr-3">Salary</th>
                      <th className="py-2 text-right">Payment</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {state.staff.map((s) => (
                      <tr key={s.id}>
                        <td className="py-3 pr-3 font-mono font-semibold text-slate-700">
                          {s.staffCode}
                        </td>
                        <td className="py-3 pr-3">
                          <div className="font-semibold text-slate-900">
                            {s.name}
                          </div>
                          <div className="text-[10px] uppercase text-slate-400">
                            {s.role.replace("_", " + ")}
                          </div>
                        </td>
                        <td className="py-3 pr-3">
                          <button
                            onClick={() => toggleStaffActive(s.id)}
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                              s.active
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-slate-200 text-slate-600"
                            }`}
                          >
                            {s.active ? "Active" : "Inactive"}
                          </button>
                        </td>
                        <td className="py-3 pr-3">
                          <select
                            value={s.attendanceToday}
                            onChange={(e) =>
                              updateStaffAttendance(
                                s.id,
                                e.target.value as StaffMember["attendanceToday"]
                              )
                            }
                            className="rounded-lg border border-slate-200 px-2 py-1 text-[11px]"
                          >
                            <option value="present">Present</option>
                            <option value="on_leave">On Leave</option>
                            <option value="absent">Absent</option>
                          </select>
                        </td>
                        <td className="py-3 pr-3 font-semibold text-slate-800">
                          {s.monthlySalary > 0
                            ? formatINR(s.monthlySalary)
                            : "Owner"}
                        </td>
                        <td className="py-3 text-right">
                          {s.monthlySalary === 0 ? (
                            <span className="text-slate-400">—</span>
                          ) : s.paidThisMonth ? (
                            <StatusPill status="paid" />
                          ) : (
                            <button
                              onClick={() => markStaffPaid(s.id)}
                              className="rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-700"
                            >
                              Mark Paid
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-12">
              {/* Medicine Inventory */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
                <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
                  <Pill className="h-4 w-4 text-teal-600" />
                  Retail Medicine Stock Management
                </h2>
                <div className="mt-3 space-y-2">
                  {state.medicines.map((m) => (
                    <div
                      key={m.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs"
                    >
                      <div>
                        <span className="font-bold text-slate-900">
                          {m.name}
                        </span>
                        <span className="ml-2 text-slate-500">
                          {m.category} · {formatINR(m.price)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-semibold ${
                            m.stock <= m.lowStockThreshold
                              ? "text-rose-600"
                              : "text-emerald-700"
                          }`}
                        >
                          Stock: {m.stock}
                        </span>
                        <button
                          onClick={() => updateMedicineStock(m.id, -1)}
                          className="rounded-md border border-slate-300 bg-white px-2 py-0.5 hover:bg-slate-100"
                        >
                          -1
                        </button>
                        <button
                          onClick={() => updateMedicineStock(m.id, 10)}
                          className="rounded-md bg-teal-600 px-2 py-0.5 font-semibold text-white hover:bg-teal-700"
                        >
                          +10
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!medName.trim()) return;
                    addMedicine({
                      name: medName,
                      category: medCategory,
                      unit: "Strip of 10",
                      price: Number(medPrice) || 50,
                      stock: Number(medStock) || 20,
                      lowStockThreshold: 10,
                    });
                    setMedName("");
                  }}
                  className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 sm:grid-cols-5"
                >
                  <input
                    value={medName}
                    onChange={(e) => setMedName(e.target.value)}
                    placeholder="Medicine Name"
                    className="rounded-lg border border-slate-300 px-2 py-1.5 text-xs"
                  />
                  <input
                    value={medCategory}
                    onChange={(e) => setMedCategory(e.target.value)}
                    placeholder="Category"
                    className="rounded-lg border border-slate-300 px-2 py-1.5 text-xs"
                  />
                  <input
                    type="number"
                    min={1}
                    value={medPrice}
                    onChange={(e) => setMedPrice(e.target.value)}
                    placeholder="Price ₹"
                    className="rounded-lg border border-slate-300 px-2 py-1.5 text-xs"
                  />
                  <input
                    type="number"
                    min={0}
                    value={medStock}
                    onChange={(e) => setMedStock(e.target.value)}
                    placeholder="Initial Stock"
                    className="rounded-lg border border-slate-300 px-2 py-1.5 text-xs"
                  />
                  <button
                    type="submit"
                    className="col-span-2 rounded-lg bg-slate-900 px-2 py-1.5 text-xs font-semibold text-white hover:bg-teal-700 sm:col-span-1"
                  >
                    + Add Stock
                  </button>
                </form>
              </div>

              {/* Offers Banner / Membership / UPI Settings */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
                <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
                  <Megaphone className="h-4 w-4 text-teal-600" />
                  Live Offers, Membership & UPI Config
                </h2>
                <div className="mt-3 space-y-3 text-xs">
                  <div>
                    <label className="font-semibold text-slate-700">
                      Home Page Offers Banner (live)
                    </label>
                    <textarea
                      rows={3}
                      value={bannerText}
                      onChange={(e) => setBannerText(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="font-semibold text-slate-700">
                        Paid Plan Price (₹)
                      </label>
                      <input
                        type="number"
                        value={memberPrice}
                        onChange={(e) => setMemberPrice(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-slate-700">
                        Clinic UPI ID
                      </label>
                      <input
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-mono text-xs"
                      />
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      updateSettings({
                        offersBannerText: bannerText,
                        paidMembershipPrice: Number(memberPrice) || 499,
                        upiId,
                      })
                    }
                    className="w-full rounded-xl bg-teal-600 py-2.5 text-xs font-semibold text-white hover:bg-teal-700"
                  >
                    Save & Reflect Live on Site
                  </button>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
