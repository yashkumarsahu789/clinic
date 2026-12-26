"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowRight,
  Baby,
  Bone,
  Calendar,
  CheckCircle2,
  Compass,
  FlaskConical,
  HeartPulse,
  Mail,
  MapPin,
  Menu,
  Phone,
  Pill,
  ShieldCheck,
  Siren,
  Stethoscope,
  X,
} from "lucide-react";
import { useClinic } from "@/context/ClinicContext";
import { ArogyaLogo } from "@/components/ArogyaLogo";
import { assetPath } from "@/lib/assets";
import { formatINR } from "@/lib/format";

const DEPARTMENTS = [
  {
    name: "General Medicine",
    desc: "Fever, respiratory infections, diabetes, hypertension, and annual preventive checkups.",
    icon: <Stethoscope className="h-5 w-5 text-[#0F766E]" />,
    bg: "bg-[#F0FDFA]",
  },
  {
    name: "Cardiology",
    desc: "12-lead ECG, 2D Echo, lipid management, and specialist cardiac consultations.",
    icon: <HeartPulse className="h-5 w-5 text-[#0F766E]" />,
    bg: "bg-[#F0FDFA]",
  },
  {
    name: "Pediatrics",
    desc: "Childhood immunizations, growth tracking, and acute pediatric care.",
    icon: <Baby className="h-5 w-5 text-[#0F766E]" />,
    bg: "bg-[#F0FDFA]",
  },
  {
    name: "Orthopedics",
    desc: "Joint pain, sports injuries, fracture care, and guided physiotherapy.",
    icon: <Bone className="h-5 w-5 text-[#0F766E]" />,
    bg: "bg-[#F0FDFA]",
  },
  {
    name: "Diagnostics & Lab",
    desc: "Same-day blood panels, HbA1c, thyroid profiles, and digital lab reports.",
    icon: <FlaskConical className="h-5 w-5 text-[#2563EB]" />,
    bg: "bg-[#EFF6FF]",
  },
  {
    name: "In-House Pharmacy",
    desc: "Verified medications synced directly with your doctor's digital prescription.",
    icon: <Pill className="h-5 w-5 text-[#0F766E]" />,
    bg: "bg-[#F0FDFA]",
  },
];

export default function HomePage() {
  const { state, startTour, loginAsRole } = useClinic();
  const router = useRouter();
  const { settings, doctors } = state;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Stitch Public Header */}
      <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6">
          <ArogyaLogo subtitle="Multispeciality Clinic" />

          <nav className="hidden items-center gap-7 text-[13px] font-medium text-[#64748B] lg:flex">
            <a href="#top" className="font-semibold text-[#2563EB]">
              Home
            </a>
            <a href="#services" className="hover:text-[#0F172A]">
              Services
            </a>
            <a href="#doctors" className="hover:text-[#0F172A]">
              Doctors
            </a>
            <a href="#how-it-works" className="hover:text-[#0F172A]">
              About
            </a>
            <a href="#contact" className="hover:text-[#0F172A]">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => startTour(0)}
              title="Start Guided Tour"
              className="hidden items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] sm:inline-flex"
            >
              <Compass className="h-3.5 w-3.5 text-[#2563EB]" />
              Tour
            </button>
            <Link
              href="/emergency"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#DC2626] px-2.5 py-2 text-xs font-semibold text-white hover:bg-[#B91C1C] sm:px-3"
            >
              <Siren className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden min-[400px]:inline">Emergency</span>
            </Link>
            <Link
              href="/login"
              className="hidden rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC] sm:inline-flex"
            >
              Patient Login
            </Link>
            <button
              onClick={() => {
                loginAsRole("patient");
                router.push("/patient");
              }}
              className="hidden items-center rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] sm:inline-flex"
            >
              Book Appointment
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center rounded-lg border border-[#E2E8F0] bg-white p-2 text-[#0F172A] hover:bg-[#F1F5F9] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Full Mobile/Tablet Navigation Drawer — nothing hidden! */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E2E8F0] bg-white px-4 py-4 lg:hidden">
            <nav className="grid grid-cols-2 gap-2 text-sm font-medium text-[#0F172A]">
              {[
                { href: "#top", label: "Home" },
                { href: "#services", label: "Services" },
                { href: "#doctors", label: "Doctors" },
                { href: "#how-it-works", label: "About" },
                { href: "#contact", label: "Contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg bg-[#F8FAFC] px-3 py-2 text-xs font-semibold hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  startTour(0);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#EFF6FF] px-3 py-2 text-left text-xs font-semibold text-[#1E40AF]"
              >
                <Compass className="h-3.5 w-3.5" />
                Guided Tour
              </button>
            </nav>

            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#F1F5F9] pt-3">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg border border-[#E2E8F0] bg-white py-2 text-center text-xs font-semibold text-[#0F172A]"
              >
                Patient Login
              </Link>
              <Link
                href="/staff-login"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg border border-[#E2E8F0] bg-[#F0FDFA] py-2 text-center text-xs font-semibold text-[#0F766E]"
              >
                Staff Portal
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  loginAsRole("patient");
                  router.push("/patient");
                }}
                className="col-span-2 rounded-lg bg-[#2563EB] py-2.5 text-xs font-semibold text-white"
              >
                Book Appointment
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6 lg:py-14">
        {/* Hero Section */}
        <section
          id="tour-home-hero"
          className="grid items-center gap-10 lg:grid-cols-12"
        >
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-xs font-medium text-[#1E40AF]">
              <MapPin className="h-3.5 w-3.5" />
              NABH Accredited · Indiranagar, Bengaluru
            </div>
            <h1 className="text-[34px] font-bold leading-[1.12] tracking-[-0.5px] text-[#0F172A] sm:text-[48px]">
              Your Health, Our Priority.
            </h1>
            <p className="max-w-lg text-[15px] leading-relaxed text-[#64748B] sm:text-[16px]">
              {settings.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  loginAsRole("patient");
                  router.push("/patient");
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF]"
              >
                <Calendar className="h-4 w-4" />
                Book Appointment
              </button>
              <Link
                href="/login"
                className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-[#F1F5F9]"
              >
                Patient Login
              </Link>
              <Link
                href="/staff-login"
                className="inline-flex items-center gap-1 px-2 py-2 text-sm font-medium text-[#64748B] hover:text-[#0F172A]"
              >
                Staff Portal <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 border-t border-[#E2E8F0] pt-6">
              <div>
                <div className="tabular-nums text-2xl font-bold text-[#0F172A]">
                  15+
                </div>
                <div className="text-xs text-[#64748B]">Specialist Doctors</div>
              </div>
              <div>
                <div className="tabular-nums text-2xl font-bold text-[#0F172A]">
                  12 min
                </div>
                <div className="text-xs text-[#64748B]">Avg. Wait Time</div>
              </div>
              <div>
                <div className="tabular-nums text-2xl font-bold text-[#0F172A]">
                  24/7
                </div>
                <div className="text-xs text-[#64748B]">Emergency Triage</div>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F1F5F9]">
              <img
                src={assetPath("/images/image_1.png")}
                alt="Doctor consulting with a patient in a bright modern clinic room"
                className="h-72 w-full object-cover sm:h-[400px]"
              />
            </div>
          </div>
        </section>

        {/* Clinical Departments & Services */}
        <section id="services" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-[26px] font-bold tracking-tight text-[#0F172A]">
                Clinical Departments &amp; Services
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Evidence-based outpatient care with integrated diagnostics and
                pharmacy.
              </p>
            </div>
            <button
              onClick={() => {
                loginAsRole("patient");
                router.push("/patient");
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline"
            >
              View all slots <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DEPARTMENTS.map((dept) => (
              <div
                key={dept.name}
                className="rounded-xl border border-[#E2E8F0] bg-white p-6 transition hover:border-[#CBD5E1]"
              >
                <div
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${dept.bg}`}
                >
                  {dept.icon}
                </div>
                <h3 className="mt-4 text-[17px] font-semibold text-[#0F172A]">
                  {dept.name}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#64748B]">
                  {dept.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Available Doctors */}
        <section id="doctors" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-[26px] font-bold tracking-tight text-[#0F172A]">
                Available Doctors
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Consult experienced specialists with transparent consultation fees
                and real-time slot availability.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-1 text-xs font-medium text-[#15803D]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Personal contacts kept private
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {doctors.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col rounded-xl border border-[#E2E8F0] bg-white p-5"
              >
                <div className="flex items-center gap-3.5">
                  {doc.image ? (
                    <img
                      src={assetPath(doc.image)}
                      alt={doc.name}
                      className="h-16 w-16 shrink-0 rounded-full border border-[#E2E8F0] object-cover"
                    />
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-sm font-bold text-[#2563EB]">
                      {doc.avatarInitials}
                    </div>
                  )}
                  <div className="min-w-0">
                    <h3 className="truncate text-[17px] font-semibold text-[#0F172A]">
                      {doc.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#0F766E]">
                      {doc.specialization}
                    </p>
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      {doc.qualification} · {doc.experienceYears} yrs exp.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      doc.schedule.startsWith("Next")
                        ? "bg-[#FFFBEB] text-[#B45309]"
                        : "bg-[#F0FDFA] text-[#0F766E]"
                    }`}
                  >
                    {doc.availabilityBadge ?? doc.schedule}
                  </span>
                  <span className="tabular-nums text-sm font-bold text-[#0F172A]">
                    {formatINR(doc.consultationFee)}
                  </span>
                </div>

                <button
                  onClick={() => {
                    loginAsRole("patient");
                    router.push("/patient");
                  }}
                  className="mt-4 w-full rounded-lg bg-[#2563EB] py-2.5 text-xs font-semibold text-white hover:bg-[#1E40AF]"
                >
                  Book Consultation
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* How Appointment Booking Works + Clinic Timings & Contact */}
        <section
          id="how-it-works"
          className="grid gap-6 lg:grid-cols-12"
        >
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <h2 className="text-[24px] font-bold tracking-tight text-[#0F172A]">
              How Appointment Booking Works
            </h2>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  step: "Step 1",
                  title: "Choose Specialist",
                  desc: "Pick your department, doctor, and preferred 24-hour time slot.",
                },
                {
                  step: "Step 2",
                  title: "Verify via OTP",
                  desc: "Sign in securely with your Indian mobile number in seconds.",
                },
                {
                  step: "Step 3",
                  title: "Track Live Token",
                  desc: "Check in at reception and view your live queue status on your phone.",
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="rounded-xl border border-[#E2E8F0] bg-white p-4"
                >
                  <div className="text-xs font-semibold text-[#2563EB]">
                    {s.step}
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-[#0F172A]">
                    {s.title}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
              <div className="text-sm font-semibold text-[#0F172A]">
                Patient Benefits
              </div>
              <div className="mt-3 grid gap-2.5 text-xs text-[#64748B] sm:grid-cols-2">
                {settings.freePlanPerks.map((perk) => (
                  <div key={perk} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F766E]" />
                    <span>{perk}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            id="contact"
            className="flex min-w-0 flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-6 lg:col-span-5"
          >
            <div>
              <h2 className="text-[22px] font-bold tracking-tight text-[#0F172A]">
                Clinic Timings &amp; Contact
              </h2>
              <div className="mt-4 divide-y divide-[#F1F5F9] text-sm">
                <div className="flex justify-between py-2.5">
                  <span className="text-[#64748B]">Monday – Saturday</span>
                  <span className="tabular-nums font-semibold text-[#0F172A]">
                    08:00 – 20:00
                  </span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span className="text-[#64748B]">Sunday (OPD)</span>
                  <span className="tabular-nums font-semibold text-[#0F172A]">
                    09:00 – 14:00
                  </span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span className="font-semibold text-[#B91C1C]">
                    Emergency Triage
                  </span>
                  <span className="font-semibold text-[#B91C1C]">24 Hours</span>
                </div>
              </div>

              <div className="mt-4 space-y-2 text-xs text-[#64748B]">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#64748B]" />
                  <span>{settings.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-[#64748B]" />
                  <span>Clinic Desk: {settings.clinicPhone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#64748B]" />
                  <span>care@arogyacare.in</span>
                </div>
              </div>
            </div>

            <Link
              href="/emergency"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#B91C1C] py-2.5 text-sm font-semibold text-white hover:bg-[#991B1B]"
            >
              <Siren className="h-4 w-4" />
              Request Emergency Assistance
            </Link>
          </div>
        </section>

        {/* Subtle Quick Demo Strip */}
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#EFF6FF] px-5 py-3.5 text-xs">
          <div className="flex items-center gap-2 font-medium text-[#1E40AF]">
            <Activity className="h-4 w-4" />
            Interactive Demo — Explore all 4 role portals or launch the 10-step
            Guided Tour.
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                loginAsRole("receptionist");
                router.push("/receptionist");
              }}
              className="rounded-lg bg-white px-3 py-1.5 font-semibold text-[#0F172A] ring-1 ring-[#E2E8F0] hover:bg-[#F8FAFC]"
            >
              Receptionist
            </button>
            <button
              onClick={() => {
                loginAsRole("doctor");
                router.push("/doctor");
              }}
              className="rounded-lg bg-white px-3 py-1.5 font-semibold text-[#0F172A] ring-1 ring-[#E2E8F0] hover:bg-[#F8FAFC]"
            >
              Doctor
            </button>
            <button
              onClick={() => {
                loginAsRole("owner_doctor");
                router.push("/owner");
              }}
              className="rounded-lg bg-white px-3 py-1.5 font-semibold text-[#0F172A] ring-1 ring-[#E2E8F0] hover:bg-[#F8FAFC]"
            >
              Owner
            </button>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E2E8F0] bg-white pb-16 sm:pb-0">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-xs text-[#64748B] sm:px-6">
          <span>© 2026 {settings.clinicName}. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <Link href="/patient" className="hover:text-[#0F172A]">
              Patient Portal
            </Link>
            <Link href="/staff-login" className="hover:text-[#0F172A]">
              Staff Login
            </Link>
            <Link
              href="/emergency"
              className="font-semibold text-[#B91C1C] hover:underline"
            >
              Emergency Protocol
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
