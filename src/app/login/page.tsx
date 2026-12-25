"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2, Siren } from "lucide-react";
import { useClinic } from "@/context/ClinicContext";
import { ArogyaLogo } from "@/components/ArogyaLogo";

type PreviewState = "default" | "otp" | "loading" | "invalid" | "verified";

export default function PatientLoginPage() {
  const { loginAsRole, signupPatient } = useClinic();
  const router = useRouter();
  const [tab, setTab] = useState<"login" | "signup">("login");
  const [method, setMethod] = useState<"mobile" | "email">("mobile");
  const [preview, setPreview] = useState<PreviewState>("default");
  const [phone, setPhone] = useState("98450 12345");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [agree, setAgree] = useState(true);

  // Signup fields
  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState(29);
  const [gender, setGender] = useState<"Male" | "Female" | "Other">("Male");

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (preview === "default") {
      setPreview("otp");
      return;
    }
    if (preview === "otp") {
      if (otp === "0000") {
        setPreview("invalid");
        return;
      }
      setPreview("verified");
      setTimeout(() => {
        loginAsRole("patient", { patientId: "pat-1" });
        router.push("/patient");
      }, 450);
    }
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;
    signupPatient({
      name: fullName,
      phone: `+91 ${phone}`,
      email: email || `${fullName.toLowerCase().replace(/\s+/g, ".")}@example.com`,
      age,
      gender,
      plan: "free",
    });
    router.push("/patient");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <header className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <ArogyaLogo subtitle="" />
          <div className="flex items-center gap-2">
            <Link
              href="/emergency"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#DC2626] px-3 py-2 text-xs font-semibold text-white hover:bg-[#B91C1C]"
            >
              <Siren className="h-3.5 w-3.5" />
              Emergency
            </Link>
            <Link
              href="/"
              className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-lg flex-col items-center px-4 py-10 sm:py-14">
        {/* Preview State Bar matching Stitch */}
        <div className="mb-5 flex w-full flex-wrap items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-[11px]">
          <span className="mr-1 font-medium text-[#64748B]">Preview State:</span>
          {(
            [
              { id: "default", label: "Default" },
              { id: "otp", label: "OTP Step" },
              { id: "loading", label: "Loading" },
              { id: "invalid", label: "Invalid OTP" },
              { id: "verified", label: "Verified" },
            ] as { id: PreviewState; label: string }[]
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setPreview(s.id)}
              className={`rounded-md px-2 py-1 font-medium transition ${
                preview === s.id
                  ? "bg-[#EFF6FF] font-semibold text-[#1E40AF]"
                  : "text-[#64748B] hover:bg-[#F1F5F9]"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Auth Card */}
        <div className="w-full max-w-[440px] rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-7">
          <div className="grid grid-cols-2 rounded-lg bg-[#F1F5F9] p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setTab("login")}
              className={`rounded-md py-2 transition ${
                tab === "login"
                  ? "bg-white text-[#0F172A] shadow-sm"
                  : "text-[#64748B]"
              }`}
            >
              Patient Login
            </button>
            <button
              type="button"
              onClick={() => setTab("signup")}
              className={`rounded-md py-2 transition ${
                tab === "signup"
                  ? "bg-white text-[#0F172A] shadow-sm"
                  : "text-[#64748B]"
              }`}
            >
              Create Account
            </button>
          </div>

          {tab === "login" ? (
            <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
              <div>
                <h1 className="text-[22px] font-bold text-[#0F172A]">
                  Welcome back
                </h1>
                <p className="mt-1 text-xs text-[#64748B]">
                  Access your appointments, prescriptions, and billing.
                </p>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#64748B]">Sign in method</span>
                <button
                  type="button"
                  onClick={() =>
                    setMethod(method === "mobile" ? "email" : "mobile")
                  }
                  className="font-semibold text-[#2563EB] hover:underline"
                >
                  {method === "mobile"
                    ? "Use Email instead"
                    : "Use Mobile instead"}
                </button>
              </div>

              {method === "mobile" ? (
                <div>
                  <label className="text-xs font-semibold text-[#0F172A]">
                    Mobile Number
                  </label>
                  <div className="mt-1 flex overflow-hidden rounded-lg border border-[#E2E8F0] focus-within:border-[#2563EB]">
                    <span className="flex items-center bg-[#F1F5F9] px-3 text-xs font-semibold text-[#64748B]">
                      +91
                    </span>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="w-full px-3 py-2.5 text-sm tabular-nums focus:outline-none"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="text-xs font-semibold text-[#0F172A]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="aarav.mehta@example.com"
                    required
                    className="mt-1 w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
              )}

              {(preview === "otp" || preview === "invalid") && (
                <div>
                  <label className="text-xs font-semibold text-[#0F172A]">
                    Enter 4-digit OTP (Demo: any digits)
                  </label>
                  <input
                    value={otp}
                    onChange={(e) => {
                      setOtp(e.target.value);
                      if (preview === "invalid") setPreview("otp");
                    }}
                    placeholder="1234"
                    maxLength={6}
                    className={`mt-1 w-full rounded-lg border px-3 py-2.5 text-center font-mono text-sm tracking-[0.4em] focus:outline-none ${
                      preview === "invalid"
                        ? "border-[#DC2626] bg-[#FEF2F2]"
                        : "border-[#E2E8F0] focus:border-[#2563EB]"
                    }`}
                  />
                  {preview === "invalid" && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#DC2626]">
                      <AlertCircle className="h-3.5 w-3.5" />
                      Invalid OTP entered. Please try again.
                    </p>
                  )}
                </div>
              )}

              {preview === "verified" && (
                <div className="flex items-center gap-2 rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] p-3 text-xs font-semibold text-[#15803D]">
                  <CheckCircle2 className="h-4 w-4" />
                  Verified! Redirecting to Patient Portal...
                </div>
              )}

              <label className="flex cursor-pointer items-start gap-2 text-xs text-[#64748B]">
                <input
                  type="checkbox"
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                  className="mt-0.5 rounded border-[#E2E8F0] text-[#2563EB]"
                />
                <span>
                  I agree to ArogyaCare&apos;s Terms of Service and Patient Privacy
                  Policy.
                </span>
              </label>

              <button
                type="submit"
                disabled={preview === "loading"}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-60"
              >
                {preview === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Verifying OTP...
                  </>
                ) : preview === "otp" ? (
                  "Verify & Enter Portal"
                ) : (
                  "Continue with OTP"
                )}
              </button>

              <div className="flex flex-col items-center gap-2 border-t border-[#F1F5F9] pt-4 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    loginAsRole("patient", { patientId: "pat-1" });
                    router.push("/patient");
                  }}
                  className="font-semibold text-[#0F766E] hover:underline"
                >
                  Instant Demo Login as Aarav Mehta →
                </button>
                <Link
                  href="/staff-login"
                  className="text-[#64748B] hover:text-[#0F172A]"
                >
                  Are you clinic staff? Sign in at Staff Portal →
                </Link>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSignupSubmit} className="mt-6 space-y-4">
              <div>
                <h1 className="text-[22px] font-bold text-[#0F172A]">
                  Create Patient Account
                </h1>
                <p className="mt-1 text-xs text-[#64748B]">
                  Book visits, track live tokens, and access prescriptions.
                </p>
              </div>

              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                placeholder="Full Name (e.g. Riya Kapoor)"
                className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  min={1}
                  max={120}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
                />
                <select
                  value={gender}
                  onChange={(e) =>
                    setGender(e.target.value as "Male" | "Female" | "Other")
                  }
                  className="rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                placeholder="Mobile Number"
                className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-sm tabular-nums focus:border-[#2563EB] focus:outline-none"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address (optional)"
                className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-[#2563EB] py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF]"
              >
                Create Account
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
