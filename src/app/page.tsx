"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowRight,
  CalendarClock,
  Check,
  Clock,
  Compass,
  Crown,
  MapPin,
  PhoneCall,
  ReceiptText,
  ShieldCheck,
  Star,
  Stethoscope,
  Ticket,
  UserCheck,
  UserCog,
  Users,
  Wallet,
} from "lucide-react";
import { useClinic } from "@/context/ClinicContext";
import { StatusPill } from "@/components/StatusPill";
import { formatINR } from "@/lib/format";
import { Role } from "@/types/clinic";

const TRUST_METRICS = [
  { value: "12,400+", label: "Patients Served" },
  { value: "4.9 / 5", label: "Verified Rating" },
  { value: "38%", label: "Less Waiting Time" },
  { value: "100%", label: "Paperless Billing & Rx" },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Book Online or Walk-In",
    desc: "Single unified queue generates Appointment # & Queue # instantly for web and front-desk visits.",
    icon: <CalendarClock className="h-5 w-5 text-teal-600" />,
  },
  {
    step: "02",
    title: "Track Live Assume Time",
    desc: "Patients see real-time Doctor wait estimates on their phone instead of sitting crowded in waiting rooms.",
    icon: <Clock className="h-5 w-5 text-sky-600" />,
  },
  {
    step: "03",
    title: "Consult with Full History",
    desc: "Doctors see past visits automatically, add charges, pick retail medicines & deduct live stock.",
    icon: <Stethoscope className="h-5 w-5 text-indigo-600" />,
  },
  {
    step: "04",
    title: "UPI / Cash & Printable Rx",
    desc: "Transparent itemized invoice, Paid Member discount, instant verification & PDF-ready receipt slip.",
    icon: <ReceiptText className="h-5 w-5 text-emerald-600" />,
  },
];

const PANEL_SHOWCASE: {
  role: Role;
  href: string;
  title: string;
  subtitle: string;
  bullets: string[];
  accent: string;
  icon: React.ReactNode;
}[] = [
  {
    role: "patient",
    href: "/patient",
    title: "Patient Portal",
    subtitle: "Self-service queue & billing",
    bullets: ["Live Queue # & Assume Time", "UPI QR & Printable Invoice", "Past visits & reviews"],
    accent: "from-teal-600 to-cyan-600",
    icon: <UserCheck className="h-5 w-5 text-white" />,
  },
  {
    role: "receptionist",
    href: "/receptionist",
    title: "Receptionist Desk",
    subtitle: "High-speed front-office ops",
    bullets: ["Walk-in & online verification", "₹0 Paid Member Referral", "Search, UPI & Emergency Calls"],
    accent: "from-sky-600 to-blue-600",
    icon: <UserCog className="h-5 w-5 text-white" />,
  },
  {
    role: "doctor",
    href: "/doctor",
    title: "Doctor Workspace",
    subtitle: "Fast charting & continuity",
    bullets: ["Carried-over session history", "1-click Rx templates", "Live medicine stock deduction"],
    accent: "from-indigo-600 to-violet-600",
    icon: <Stethoscope className="h-5 w-5 text-white" />,
  },
  {
    role: "owner_doctor",
    href: "/owner",
    title: "Owner Center",
    subtitle: "Analytics & complete control",
    bullets: ["7-Day Revenue trend chart", "Staff IDs, attendance & salary", "Owner ↔ Doctor view switcher"],
    accent: "from-amber-500 to-orange-600",
    icon: <Crown className="h-5 w-5 text-white" />,
  },
];

export default function HomePage() {
  const { state, startTour, loginAsRole } = useClinic();
  const router = useRouter();
  const { settings, doctors, reviews, appointments } = state;

  const liveBoard = appointments
    .filter((a) => a.status !== "cancelled")
    .slice(0, 3);

  return (
    <div className="space-y-16">
      {/* Luxury Editorial Hero + Live Clinic Queue Preview */}
      <section
        id="tour-home-hero"
        className="relative overflow-hidden rounded-[2rem] border border-slate-800/40 bg-gradient-to-br from-slate-950 via-teal-950 to-slate-900 p-6 text-white shadow-2xl sm:p-10 lg:p-12"
      >
        <div className="bg-hero-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />

        <div className="relative grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-teal-100 backdrop-blur">
              <span className="live-dot h-2 w-2 rounded-full bg-emerald-400" />
              All-in-One Smart Clinic Operating System
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              {settings.clinicName}
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-lg">
              {settings.tagline}. Deliver a 5-star patient experience with live
              queues, Doctor Assume Time countdowns, retail pharmacy stock,
              printable digital invoices, and complete Owner control.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => startTour(0)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-teal-500/25 transition hover:bg-teal-400 sm:w-auto"
              >
                <Compass className="h-4 w-4 shrink-0" />
                Start 10-Step Guided Tour
              </button>
              <Link
                href="/login"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20 sm:w-auto"
              >
                Book Visit / Patient Login
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                Doctor Privacy Protected
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Wallet className="h-4 w-4 text-amber-300" />
                Zero Gateway Fees (UPI / Cash)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Activity className="h-4 w-4 text-cyan-300" />
                Live Stock & Billing
              </span>
            </div>
          </div>

          {/* Right Side: Live Queue Board + Emergency Paid Call */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-200">
                  <Ticket className="h-4 w-4" />
                  Live Clinic Queue Board
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                  <span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  REAL-TIME
                </span>
              </div>
              <div className="mt-3 space-y-2">
                {liveBoard.map((apt) => (
                  <div
                    key={apt.id}
                    className="flex items-center justify-between gap-2 rounded-xl bg-slate-900/60 px-3 py-2.5 text-xs ring-1 ring-white/10"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-bold text-white">
                        Q#{apt.queueNumber} · {apt.patientName}
                      </div>
                      <div className="truncate text-[11px] text-slate-400">
                        {apt.doctorName} · Est.{" "}
                        {apt.assumeTimeMins ?? "TBD"}
                        {apt.assumeTimeMins !== null ? " min" : ""}
                      </div>
                    </div>
                    <StatusPill status={apt.status} />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-400/30 bg-gradient-to-r from-amber-500/20 to-rose-500/20 p-4 backdrop-blur">
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-200">
                  <PhoneCall className="h-3.5 w-3.5" />
                  Emergency Paid Call · {formatINR(settings.emergencyCallFee)}
                </div>
                <div className="mt-0.5 text-lg font-extrabold tracking-tight text-white">
                  {settings.emergencyPhone}
                </div>
              </div>
              <button
                onClick={() => {
                  loginAsRole("receptionist");
                  router.push("/receptionist");
                }}
                className="rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-slate-900 hover:bg-amber-100"
              >
                Open Desk
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & ROI Metrics Strip */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {TRUST_METRICS.map((m) => (
          <div
            key={m.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="text-2xl font-extrabold tracking-tight text-teal-700 sm:text-3xl">
              {m.value}
            </div>
            <div className="mt-1 text-xs font-medium text-slate-500">
              {m.label}
            </div>
          </div>
        ))}
      </section>

      {/* 4 Role Panels Showcase */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
              Complete Multi-Role Platform
            </span>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              4 Dedicated Dashboards, One Synced System
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Click any card to launch its live interactive workspace instantly.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PANEL_SHOWCASE.map((panel) => (
            <button
              key={panel.role}
              onClick={() => {
                loginAsRole(panel.role);
                router.push(panel.href);
              }}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-teal-400 hover:shadow-xl"
            >
              <div
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${panel.accent} shadow-md`}
              >
                {panel.icon}
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">
                {panel.title}
              </h3>
              <p className="text-xs font-medium text-slate-500">
                {panel.subtitle}
              </p>
              <ul className="mt-4 flex-1 space-y-1.5 text-xs text-slate-600">
                {panel.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-1.5">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-teal-700 group-hover:gap-2 transition-all">
                Launch Panel
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
            End-to-End Clinic Flow
          </span>
          <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            How CarePulse Saves Hours Every Day
          </h2>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className="relative rounded-2xl border border-slate-100 bg-slate-50 p-5"
            >
              <span className="font-mono text-2xl font-extrabold text-slate-200">
                {item.step}
              </span>
              <div className="mt-2 inline-flex rounded-xl bg-white p-2.5 shadow-sm ring-1 ring-slate-200">
                {item.icon}
              </div>
              <h3 className="mt-3 text-sm font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Specialists — Privacy Enforced */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Meet Our Specialists
            </h2>
            <p className="text-sm text-slate-500">
              Qualification, schedule & cabin shown. Personal phone/email are
              strictly kept private.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            Doctor Privacy Protected
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {doctors.map((doc) => (
            <div
              key={doc.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-600 to-cyan-700 text-sm font-bold text-white shadow-sm">
                  {doc.avatarInitials}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-slate-900">{doc.name}</h3>
                    {doc.isOwnerDoctor && (
                      <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 ring-1 ring-indigo-200">
                        Owner
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-semibold text-teal-700">
                    {doc.specialization}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {doc.qualification}
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <CalendarClock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span>{doc.schedule}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Stethoscope className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span>
                    {doc.room} · {doc.experienceYears} yrs experience
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span>
                    Consultation:{" "}
                    <strong className="text-slate-900">
                      {formatINR(doc.consultationFee)}
                    </strong>
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  loginAsRole("patient");
                  router.push("/patient");
                }}
                className="mt-5 w-full rounded-xl bg-slate-900 py-2.5 text-xs font-semibold text-white transition hover:bg-teal-700"
              >
                Book Appointment
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Plans Section */}
      <section className="space-y-5">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Free vs Paid Membership
          </h2>
          <p className="text-sm text-slate-500">
            Built-in patient retention engine with instant Paid Member Referral
            rewards.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">Free Plan</h3>
              <span className="text-2xl font-extrabold text-slate-900">₹0</span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Perfect for occasional visits and live queue tracking.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
              {settings.freePlanPerks.map((perk) => (
                <li key={perk} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/signup"
              className="mt-6 block w-full rounded-xl border border-slate-300 py-2.5 text-center text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Sign Up Free
            </Link>
          </div>

          <div className="relative rounded-2xl border-2 border-teal-600 bg-gradient-to-b from-teal-50/40 to-white p-6 shadow-lg">
            <span className="absolute -top-3 right-5 rounded-full bg-teal-600 px-3 py-0.5 text-xs font-bold text-white shadow">
              Most Popular · Referral ₹0
            </span>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Paid Membership
                </h3>
                <p className="text-xs font-medium text-teal-700">
                  {settings.paidMembershipDuration}
                </p>
              </div>
              <span className="text-2xl font-extrabold text-teal-700">
                {formatINR(settings.paidMembershipPrice)}
              </span>
            </div>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
              {settings.paidPlanPerks.map((perk) => (
                <li key={perk} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => {
                loginAsRole("patient");
                router.push("/patient");
              }}
              className="mt-6 block w-full rounded-xl bg-teal-600 py-2.5 text-center text-sm font-bold text-white shadow-sm hover:bg-teal-700"
            >
              Explore Membership in Patient Panel
            </button>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Patient Reviews
          </h2>
          <span className="text-xs font-medium text-slate-500">
            {reviews.length} verified reviews
          </span>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {reviews.slice(0, 3).map((rev) => (
            <div
              key={rev.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-semibold text-teal-700">
                  {rev.planBadge}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                &ldquo;{rev.comment}&rdquo;
              </p>
              <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                <span className="font-bold text-slate-800">
                  {rev.patientName}
                </span>
                <span>{rev.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Clinic Location & Staff Entry */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-900 px-6 py-5 text-white shadow-lg">
        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
          <span className="inline-flex items-center gap-2 text-slate-300">
            <MapPin className="h-4 w-4 text-teal-400" />
            {settings.address}
          </span>
          <span className="inline-flex items-center gap-2 text-slate-300">
            <Users className="h-4 w-4 text-teal-400" />
            Owner-controlled Staff Portal
          </span>
        </div>
        <Link
          href="/staff-login"
          className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-slate-900 hover:bg-teal-100"
        >
          Staff Login
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </section>
    </div>
  );
}
