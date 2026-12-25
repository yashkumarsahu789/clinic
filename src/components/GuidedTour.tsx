"use client";

import React, { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { useClinic } from "@/context/ClinicContext";
import { TOUR_OPTIONS, TOUR_STEPS_BY_MODE, TourMode } from "@/data/tourSteps";

export function GuidedTour() {
  const {
    tourMenuOpen,
    tourOpen,
    tourMode,
    tourStep,
    openTourMenu,
    closeTourMenu,
    startTour,
    closeTour,
    setTourStep,
    loginAsRole,
    switchOwnerView,
  } = useClinic();
  const router = useRouter();
  const pathname = usePathname();

  const steps = TOUR_STEPS_BY_MODE[tourMode] ?? TOUR_STEPS_BY_MODE.overall;
  const current = steps[tourStep] ?? steps[0];
  const overallOption = TOUR_OPTIONS.find((o) => o.id === "overall")!;
  const povOptions = TOUR_OPTIONS.filter((o) => o.id !== "overall");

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
      if (current.targetId) {
        const target = document.getElementById(current.targetId);
        if (target) {
          target.classList.add("tour-highlight");
          target.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 340);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tourOpen, tourMode, tourStep]);

  const handleLaunch = (mode: TourMode) => {
    startTour(0, mode);
  };

  return (
    <>
      {/* Always-accessible Floating Guided Tour Trigger on every page */}
      {!tourOpen && !tourMenuOpen && (
        <button
          onClick={openTourMenu}
          aria-label="Open Guided Tour options"
          className="shadow-modal fixed bottom-4 right-4 z-[55] inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1E40AF] sm:bottom-5 sm:right-5"
        >
          <Compass className="h-4 w-4 shrink-0" />
          <span>Guided Tour</span>
        </button>
      )}

      {/* 2-Option Tour Chooser Modal */}
      {tourMenuOpen && (
        <div className="fixed inset-0 z-[75] flex items-center justify-center bg-slate-900/55 p-3 backdrop-blur-sm sm:p-6">
          <div className="shadow-modal max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                  <Compass className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-lg font-bold text-[#0F172A] sm:text-xl">
                    Choose Your Interactive Tour
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    Explore every feature automatically with live role switching
                    &amp; spotlights.
                  </p>
                </div>
              </div>
              <button
                onClick={closeTourMenu}
                aria-label="Close tour menu"
                className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Option 2 (Highlighted First): Overall Full Platform Tour */}
            <div className="mt-5">
              <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                <Layers className="h-3.5 w-3.5" />
                Option 1 · Complete Website Walkthrough
              </div>
              <button
                onClick={() => handleLaunch("overall")}
                className="group w-full rounded-xl border-2 border-[#2563EB] bg-[#EFF6FF]/60 p-4 text-left transition hover:bg-[#EFF6FF]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#0F172A] sm:text-base">
                      {overallOption.title}
                    </span>
                    <span className="rounded-full bg-[#2563EB] px-2.5 py-0.5 text-[10px] font-bold text-white">
                      {overallOption.badge}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-[#1E40AF]">
                    {overallOption.subtitle}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                  {overallOption.description}
                </p>
              </button>
            </div>

            {/* Option 1: Role-Wise POV Tours */}
            <div className="mt-6">
              <div className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
                <Users className="h-3.5 w-3.5" />
                Option 2 · Choose a Role POV Tour
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {povOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => handleLaunch(opt.id)}
                    className="flex flex-col rounded-xl border border-[#E2E8F0] bg-white p-4 text-left transition hover:border-[#2563EB] hover:bg-[#F8FAFC]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${opt.accent}`}
                      >
                        {opt.badge}
                      </span>
                      <ChevronRight className="h-3.5 w-3.5 text-[#64748B]" />
                    </div>
                    <h3 className="mt-2.5 text-sm font-bold text-[#0F172A]">
                      {opt.title}
                    </h3>
                    <div className="mt-0.5 text-[11px] font-semibold text-[#0F766E]">
                      {opt.subtitle}
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-[#64748B]">
                      {opt.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Active Floating Guided Tour Card */}
      {tourOpen && (
        <div className="shadow-modal fixed bottom-3 left-3 right-3 z-[65] mx-auto max-h-[75vh] max-w-xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:bottom-5 sm:left-6 sm:right-auto sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] text-white">
                <Compass className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[10px] font-semibold text-[#1E40AF]">
                    {current.badge}
                  </span>
                  <span className="tabular-nums text-xs font-medium text-[#64748B]">
                    Step {tourStep + 1} of {steps.length}
                  </span>
                </div>
                <h3 className="mt-0.5 text-sm font-semibold text-[#0F172A] sm:text-base">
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

          <p className="mt-2.5 text-xs leading-relaxed text-[#64748B] sm:text-sm">
            {current.summary}
          </p>

          <ul className="mt-2.5 space-y-1.5">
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

          <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-[#F1F5F9]">
            <div
              className="h-full rounded-full bg-[#2563EB] transition-all duration-300"
              style={{
                width: `${((tourStep + 1) / steps.length) * 100}%`,
              }}
            />
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <button
                onClick={openTourMenu}
                className="text-xs font-semibold text-[#2563EB] hover:underline"
              >
                Switch Tour
              </button>
              <button
                onClick={closeTour}
                className="text-xs font-medium text-[#64748B] hover:text-[#0F172A]"
              >
                Skip
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                disabled={tourStep === 0}
                onClick={() => setTourStep(Math.max(0, tourStep - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>
              <button
                onClick={() => {
                  if (tourStep >= steps.length - 1) {
                    closeTour();
                  } else {
                    setTourStep(tourStep + 1);
                  }
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-[#2563EB] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1E40AF]"
              >
                {tourStep >= steps.length - 1 ? "Finish Tour" : "Next"}
                {tourStep < steps.length - 1 && (
                  <ChevronRight className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
