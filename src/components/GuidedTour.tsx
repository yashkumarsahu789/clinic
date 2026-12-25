"use client";

import React, { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Sparkles,
  X,
} from "lucide-react";
import { useClinic } from "@/context/ClinicContext";
import { TOUR_STEPS } from "@/data/tourSteps";

export function GuidedTour() {
  const {
    tourOpen,
    tourStep,
    closeTour,
    setTourStep,
    loginAsRole,
    switchOwnerView,
  } = useClinic();
  const router = useRouter();
  const pathname = usePathname();

  const current = TOUR_STEPS[tourStep] ?? TOUR_STEPS[0];

  useEffect(() => {
    if (!tourOpen) {
      document
        .querySelectorAll(".tour-highlight")
        .forEach((el) => el.classList.remove("tour-highlight"));
      return;
    }

    if (current.autoRole) {
      loginAsRole(current.autoRole);
      if (current.autoRole === "owner_doctor" && current.ownerView) {
        switchOwnerView(current.ownerView);
      }
    }

    if (pathname !== current.route) {
      router.push(current.route);
    }

    const timer = setTimeout(() => {
      document
        .querySelectorAll(".tour-highlight")
        .forEach((el) => el.classList.remove("tour-highlight"));
      const target = document.getElementById(current.targetId);
      if (target) {
        target.classList.add("tour-highlight");
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 320);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tourOpen, tourStep]);

  if (!tourOpen) return null;

  const isFirst = tourStep === 0;
  const isLast = tourStep === TOUR_STEPS.length - 1;

  return (
    <div className="shadow-modal fixed bottom-3 left-3 right-3 z-[60] mx-auto max-h-[75vh] max-w-xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:bottom-5 sm:left-6 sm:right-auto sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB] text-white">
            <Compass className="h-4 w-4" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[11px] font-semibold text-[#1E40AF]">
                {current.badge}
              </span>
              <span className="text-xs font-medium text-[#64748B]">
                Step {tourStep + 1} of {TOUR_STEPS.length}
              </span>
            </div>
            <h3 className="text-base font-semibold text-[#0F172A]">
              {current.title}
            </h3>
          </div>
        </div>
        <button
          onClick={closeTour}
          className="rounded-lg p-1 text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
          aria-label="Close guided tour"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
        {current.summary}
      </p>

      <ul className="mt-3 space-y-1.5">
        {current.highlights.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 text-xs text-[#0F172A]"
          >
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* Progress bar */}
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#F1F5F9]">
        <div
          className="h-full rounded-full bg-[#2563EB] transition-all duration-300"
          style={{
            width: `${((tourStep + 1) / TOUR_STEPS.length) * 100}%`,
          }}
        />
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <button
          onClick={closeTour}
          className="text-xs font-medium text-[#64748B] hover:text-[#0F172A]"
        >
          Skip Tour
        </button>
        <div className="flex items-center gap-2">
          <button
            disabled={isFirst}
            onClick={() => setTourStep(Math.max(0, tourStep - 1))}
            className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Prev
          </button>
          <button
            onClick={() => {
              if (isLast) {
                closeTour();
              } else {
                setTourStep(tourStep + 1);
              }
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-[#2563EB] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1E40AF]"
          >
            {isLast ? "Finish Tour" : "Next"}
            {!isLast && <ChevronRight className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
