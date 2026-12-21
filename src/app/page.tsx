"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CalendarClock,
  Check,
  Clock,
  Compass,
  PhoneCall,
  ShieldCheck,
  Star,
  Stethoscope,
  Users,
} from "lucide-react";
import { useClinic } from "@/context/ClinicContext";
import { formatINR } from "@/lib/format";

export default function HomePage() {
  const { state, startTour, loginAsRole } = useClinic();
  const router = useRouter();
  const { settings, doctors, reviews, appointments } = state;

  const activeQueue = appointments.filter(
    (a) => a.status === "waiting" || a.status === "in_consultation"
  ).length;

  return (
    <div className="space-y-14">
      {/* Hero Section */}
      <section
        id="tour-home-hero"
        className="overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-teal-700 via-teal-600 to-cyan-700 p-5 text-white shadow-lg sm:p-10 lg:p-12"
      >
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-amber-300" />
              Interactive Clinic Platform Demo · Zero Setup Required
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {settings.clinicName}
            </h1>
            <p className="max-w-xl text-sm text-teal-50 sm:text-lg">
              {settings.tagline}. Real-time queues, Doctor Assume Time
              countdowns, session continuity, retail medicine stock, and
              transparent UPI/Cash billing — all in one modern platform.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => startTour(0)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-teal-800 shadow-sm hover:bg-teal-50 sm:w-auto"
              >
                <Compass className="h-4 w-4 shrink-0" />
                Start Guided Tour (10 Steps)
              </button>
              <Link
                href="/login"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-900/40 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/30 hover:bg-teal-900/60 sm:w-auto"
              >
                Patient Login / Book Visit
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
              <button
                onClick={() => {
                  loginAsRole("patient");
                  router.push("/patient");
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 px-4 py-3 text-sm font-medium text-white hover:bg-white/10 sm:w-auto"
              >
                Try Live Patient Demo
              </button>
            </div>
          </div>

          {/* Emergency Paid Call Card */}
          <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur lg:col-span-5">
            <div className="flex items-center gap-2 text-amber-200">
              <PhoneCall className="h-5 w-5 shrink-0" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Emergency Paid Call
              </span>
            </div>
            <p className="mt-2 break-words text-xl font-bold tracking-tight sm:text-2xl">
              {settings.emergencyPhone}
            </p>
            <p className="mt-1 text-sm text-teal-50">
              Urgent doctor guidance by phone. Pay{" "}
              <span className="font-semibold text-white">
                {formatINR(settings.emergencyCallFee)}
              </span>{" "}
              via UPI → Receptionist verifies & marks Paid → connects directly
              to the Doctor.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-center">
              <div className="rounded-xl bg-white/15 p-3">
                <div className="text-xl font-bold">{activeQueue}</div>
                <div className="text-[11px] text-teal-100">
                  Patients in Live Queue
                </div>
              </div>
              <div className="rounded-xl bg-white/15 p-3">
                <div className="text-xl font-bold">{doctors.length}</div>
                <div className="text-[11px] text-teal-100">
                  Active Specialists
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Section — Privacy enforced */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Meet Our Specialists
            </h2>
            <p className="text-sm text-slate-500">
              Qualification, schedule & cabin shown. Personal phone/email are
              strictly kept private.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            Doctor Privacy Protected
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {doctors.map((doc) => (
            <div
              key={doc.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-sm font-bold text-teal-700 ring-1 ring-teal-200">
                  {doc.avatarInitials}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-900">
                      {doc.name}
                    </h3>
                    {doc.isOwnerDoctor && (
                      <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                        Owner
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-teal-700">
                    {doc.specialization}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {doc.qualification}
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <CalendarClock className="h-3.5 w-3.5 text-slate-400" />
                  <span>{doc.schedule}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Stethoscope className="h-3.5 w-3.5 text-slate-400" />
                  <span>
                    {doc.room} · {doc.experienceYears} yrs experience
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-slate-400" />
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
                className="mt-4 w-full rounded-xl bg-slate-900 py-2 text-xs font-semibold text-white hover:bg-teal-700"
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
          <h2 className="text-2xl font-bold text-slate-900">
            Free vs Paid Membership
          </h2>
          <p className="text-sm text-slate-500">
            Transparent 1-month demo plan with instant Paid Member Referral
            rewards.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">Free Plan</h3>
              <span className="text-2xl font-bold text-slate-900">₹0</span>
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

          <div className="relative rounded-2xl border-2 border-teal-600 bg-white p-6 shadow-md">
            <span className="absolute -top-3 right-5 rounded-full bg-teal-600 px-3 py-0.5 text-xs font-semibold text-white">
              Most Popular · Referral ₹0
            </span>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Paid Membership
                </h3>
                <p className="text-xs text-teal-700">
                  {settings.paidMembershipDuration}
                </p>
              </div>
              <span className="text-2xl font-bold text-teal-700">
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
              className="mt-6 block w-full rounded-xl bg-teal-600 py-2.5 text-center text-sm font-semibold text-white hover:bg-teal-700"
            >
              View Membership in Patient Panel
            </button>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Patient Reviews</h2>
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
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                  {rev.planBadge}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                &ldquo;{rev.comment}&rdquo;
              </p>
              <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-800">
                  {rev.patientName}
                </span>
                <span>{rev.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Subtle Staff Login Footer Entry */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-100/70 px-6 py-4">
        <div className="flex items-center gap-3 text-sm text-slate-600">
          <Users className="h-4 w-4 text-slate-500" />
          <span>
            Clinic team member? Access Receptionist, Doctor, or Owner panels via
            the dedicated Staff Login portal.
          </span>
        </div>
        <Link
          href="/staff-login"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-teal-500 hover:text-teal-700"
        >
          Staff Login
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </section>
    </div>
  );
}
