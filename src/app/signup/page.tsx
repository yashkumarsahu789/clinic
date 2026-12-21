"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, UserPlus } from "lucide-react";
import { useClinic } from "@/context/ClinicContext";

export default function PatientSignupPage() {
  const { signupPatient } = useClinic();
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+91 ");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState(29);
  const [gender, setGender] = useState<"Male" | "Female" | "Other">("Male");
  const [plan, setPlan] = useState<"free" | "paid">("free");

  const handleQuickFill = () => {
    setName("Riya Kapoor");
    setPhone("+91 98765 43210");
    setEmail("riya.kapoor@example.com");
    setAge(27);
    setGender("Female");
    setPlan("paid");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    signupPatient({ name, phone, email, age, gender, plan });
    router.push("/patient");
  };

  return (
    <div className="mx-auto max-w-lg space-y-6 py-6">
      <div className="text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-sm">
          <UserPlus className="h-6 w-6" />
        </span>
        <h1 className="mt-3 text-2xl font-bold text-slate-900">
          Patient Self-Signup
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Create your CarePulse account to book visits & track live queues.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleQuickFill}
            className="text-xs font-semibold text-teal-700 hover:underline"
          >
            Auto-fill demo details
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="text-xs font-semibold text-slate-700">
              Full Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="e.g. Riya Kapoor"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">
              Phone
            </label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">Age</label>
            <input
              type="number"
              min={1}
              max={120}
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">
              Gender
            </label>
            <select
              value={gender}
              onChange={(e) =>
                setGender(e.target.value as "Male" | "Female" | "Other")
              }
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="grid gap-3 pt-1 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setPlan("free")}
            className={`rounded-xl border p-3 text-left text-xs ${
              plan === "free"
                ? "border-teal-600 bg-teal-50"
                : "border-slate-200 hover:bg-slate-50"
            }`}
          >
            <div className="font-bold text-slate-900">Free Plan — ₹0</div>
            <div className="mt-0.5 text-slate-500">
              Queue #, Assume Time & history
            </div>
          </button>
          <button
            type="button"
            onClick={() => setPlan("paid")}
            className={`rounded-xl border p-3 text-left text-xs ${
              plan === "paid"
                ? "border-teal-600 bg-teal-50"
                : "border-slate-200 hover:bg-slate-50"
            }`}
          >
            <div className="font-bold text-teal-800">
              Paid Member — ₹499/mo
            </div>
            <div className="mt-0.5 text-slate-500">
              ₹0 referral + 10% medicine off
            </div>
          </button>
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
        >
          Create Patient Account
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      <p className="text-center text-xs text-slate-500">
        Already registered?{" "}
        <Link
          href="/login"
          className="font-semibold text-teal-700 hover:underline"
        >
          Patient Login
        </Link>
      </p>
    </div>
  );
}
