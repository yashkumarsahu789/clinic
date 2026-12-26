"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import {
  Appointment,
  ClinicSettings,
  ClinicState,
  CurrentUser,
  EmergencyCall,
  Medicine,
  Patient,
  PaymentMethod,
  Role,
  StaffMember,
} from "@/types/clinic";
import { INITIAL_CLINIC_STATE, TODAY } from "@/data/mockData";
import { TourMode } from "@/data/tourSteps";
import { calcAppointmentTotal } from "@/lib/format";

const STORAGE_KEY = "arogyacare_clinic_state_v2";

interface NewAppointmentInput {
  patientId?: string;
  patientName: string;
  patientPhone: string;
  doctorId: string;
  date: string;
  slot: string;
  reason: string;
  source: "online" | "walkin" | "followup";
  isMemberReferral?: boolean;
  referredByMemberName?: string;
  paymentMethod?: PaymentMethod;
  status?: Appointment["status"];
}

interface ClinicContextValue {
  state: ClinicState;
  hydrated: boolean;
  toast: string | null;
  clearToast: () => void;
  showToast: (msg: string) => void;
  // Tour
  tourMenuOpen: boolean;
  tourOpen: boolean;
  tourMode: TourMode;
  tourStep: number;
  openTourMenu: () => void;
  closeTourMenu: () => void;
  startTour: (step?: number, mode?: TourMode) => void;
  closeTour: () => void;
  setTourStep: (step: number) => void;
  // Auth
  loginAsRole: (role: Role, opts?: { patientId?: string; doctorId?: string }) => void;
  signupPatient: (input: {
    name: string;
    phone: string;
    email: string;
    age: number;
    gender: "Male" | "Female" | "Other";
    plan: "free" | "paid";
  }) => Patient;
  logout: () => void;
  switchOwnerView: (view: "owner" | "doctor") => void;
  // Appointments & Queue
  bookAppointment: (input: NewAppointmentInput) => Appointment;
  verifyAppointment: (appointmentId: string) => void;
  toggleMemberReferral: (appointmentId: string, referrerName?: string) => void;
  updateAssumeTime: (appointmentId: string, mins: number | null) => void;
  setAppointmentStatus: (
    appointmentId: string,
    status: Appointment["status"]
  ) => void;
  updateDoctorNotes: (
    appointmentId: string,
    diagnosis: string,
    notes: string
  ) => void;
  addChargeToAppointment: (
    appointmentId: string,
    label: string,
    amount: number
  ) => void;
  removeChargeFromAppointment: (appointmentId: string, chargeId: string) => void;
  addMedicineToAppointment: (
    appointmentId: string,
    medicineId: string,
    qty?: number
  ) => void;
  removeMedicineFromAppointment: (
    appointmentId: string,
    medicineId: string
  ) => void;
  completeAppointment: (
    appointmentId: string,
    followUp?: { mode: "direct" | "receptionist"; date: string; reason: string }
  ) => void;
  // Payments
  submitPatientPayment: (
    appointmentId: string,
    method: PaymentMethod,
    upiRef?: string
  ) => void;
  markPaymentPaid: (appointmentId: string) => void;
  // Emergency calls
  logEmergencyCall: (input: {
    callerName: string;
    phone: string;
    reason: string;
    assignedDoctorId: string;
    upiRef?: string;
  }) => void;
  markEmergencyPaid: (id: string) => void;
  setEmergencyStatus: (id: string, status: EmergencyCall["callStatus"]) => void;
  // Follow-ups
  bookFromFollowUpRequest: (requestId: string) => void;
  // Patient / Reviews / Plan
  upgradePatientPlan: (patientId: string) => void;
  addReview: (patientName: string, rating: number, comment: string, isPaidMember: boolean) => void;
  // Owner controls
  createStaffMember: (input: {
    name: string;
    role: StaffMember["role"];
    monthlySalary: number;
  }) => void;
  toggleStaffActive: (staffId: string) => void;
  updateStaffAttendance: (
    staffId: string,
    attendance: StaffMember["attendanceToday"]
  ) => void;
  markStaffPaid: (staffId: string) => void;
  updateMedicineStock: (medicineId: string, delta: number) => void;
  addMedicine: (input: Omit<Medicine, "id">) => void;
  updateSettings: (partial: Partial<ClinicSettings>) => void;
  resetDemoData: () => void;
}

const ClinicContext = createContext<ClinicContextValue | null>(null);

export function ClinicProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ClinicState>(INITIAL_CLINIC_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [tourMenuOpen, setTourMenuOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [tourMode, setTourMode] = useState<TourMode>("overall");
  const [tourStep, setTourStepState] = useState(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ClinicState;
        if (parsed && parsed.settings && parsed.doctors) {
          setState(parsed);
        }
      }
    } catch {
      // Fallback to initial seed
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in demo mode
    }
  }, [state, hydrated]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const clearToast = useCallback(() => setToast(null), []);

  const openTourMenu = useCallback(() => {
    setTourOpen(false);
    setTourMenuOpen(true);
  }, []);

  const closeTourMenu = useCallback(() => setTourMenuOpen(false), []);

  const startTour = useCallback((step = 0, mode?: TourMode) => {
    if (mode) {
      setTourMode(mode);
      setTourStepState(step);
      setTourMenuOpen(false);
      setTourOpen(true);
      return;
    }
    // If called without explicit mode, open the 2-option Tour Chooser modal
    setTourOpen(false);
    setTourMenuOpen(true);
  }, []);

  const closeTour = useCallback(() => setTourOpen(false), []);
  const setTourStep = useCallback((step: number) => setTourStepState(step), []);

  const loginAsRole = useCallback(
    (role: Role, opts?: { patientId?: string; doctorId?: string }) => {
      let user: CurrentUser;
      if (role === "patient") {
        const pat =
          state.patients.find((p) => p.id === opts?.patientId) ??
          state.patients[0];
        user = pat
          ? {
              role: "patient",
              name: pat.name,
              patientId: pat.id,
            }
          : {
              role: "patient",
              name: "Guest Patient",
            };
      } else if (role === "receptionist") {
        user = {
          role: "receptionist",
          name: "Kavya Rao",
          staffId: "stf-1",
        };
      } else if (role === "doctor") {
        const docId = opts?.doctorId ?? "doc-2";
        const doc =
          state.doctors.find((d) => d.id === docId) ?? state.doctors[1];
        user = {
          role: "doctor",
          name: doc.name,
          staffId: "stf-3",
          doctorId: doc.id,
        };
      } else if (role === "owner_doctor") {
        user = {
          role: "owner_doctor",
          name: "Dr. Ananya Mehta",
          staffId: "stf-2",
          doctorId: "doc-1",
          activeView: "owner",
        };
      } else {
        user = {
          role: "owner",
          name: "Siddharth Mehta",
          staffId: "stf-4",
          activeView: "owner",
        };
      }
      setState((prev) => ({ ...prev, currentUser: user }));
      showToast(`Signed in as ${user.name}`);
    },
    [state.patients, state.doctors, showToast]
  );

  const signupPatient: ClinicContextValue["signupPatient"] = useCallback(
    (input) => {
      const newPat: Patient = {
        id: `pat-${Date.now()}`,
        name: input.name,
        phone: input.phone,
        email: input.email,
        age: input.age,
        gender: input.gender,
        plan: input.plan,
        memberSince: TODAY,
        memberExpiresAt:
          input.plan === "paid" ? "2027-01-20" : undefined,
        referralCount: 0,
        history: [],
      };
      setState((prev) => ({
        ...prev,
        patients: [newPat, ...prev.patients],
        currentUser: {
          role: "patient",
          name: newPat.name,
          patientId: newPat.id,
        },
      }));
      showToast(`Welcome, ${newPat.name}! Account created.`);
      return newPat;
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, currentUser: null }));
    showToast("Signed out");
  }, [showToast]);

  const switchOwnerView = useCallback((view: "owner" | "doctor") => {
    setState((prev) => {
      if (!prev.currentUser) return prev;
      return {
        ...prev,
        currentUser: { ...prev.currentUser, activeView: view },
      };
    });
  }, []);

  const bookAppointment: ClinicContextValue["bookAppointment"] = useCallback(
    (input) => {
      const doc =
        state.doctors.find((d) => d.id === input.doctorId) ?? state.doctors[0];
      const existingPat =
        input.patientId
          ? state.patients.find((p) => p.id === input.patientId)
          : state.patients.find(
              (p) =>
                p.name.toLowerCase() === input.patientName.trim().toLowerCase()
            );

      const patientId = existingPat?.id ?? `pat-${Date.now()}`;
      const maxQueue = state.appointments.reduce(
        (m, a) => Math.max(m, a.queueNumber),
        0
      );
      const aptNum = `APT-${2044 + state.appointments.length}`;
      const consultationFee = input.isMemberReferral ? 0 : doc.consultationFee;

      const newApt: Appointment = {
        id: `apt-${Date.now()}`,
        appointmentNumber: aptNum,
        queueNumber: maxQueue + 1,
        patientId,
        patientName: input.patientName.trim(),
        patientPhone: input.patientPhone.trim(),
        doctorId: doc.id,
        doctorName: doc.name,
        date: input.date || TODAY,
        slot: input.slot || "12:00 PM",
        source: input.source,
        reason: input.reason.trim() || "General Consultation",
        status:
          input.status ??
          (input.source === "online" ? "pending_verification" : "waiting"),
        assumeTimeMins: (maxQueue + 1) * 12,
        isMemberReferral: Boolean(input.isMemberReferral),
        referredByMemberName: input.referredByMemberName,
        consultationFee,
        charges: [],
        medicines: [],
        diagnosis: "",
        notes: "",
        paymentMethod: input.paymentMethod ?? "none",
        paymentStatus: "unpaid",
        createdAt: new Date().toISOString(),
      };

      setState((prev) => {
        const patients = existingPat
          ? prev.patients
          : [
              {
                id: patientId,
                name: input.patientName.trim(),
                phone: input.patientPhone.trim(),
                email: `${input.patientName
                  .trim()
                  .toLowerCase()
                  .replace(/\s+/g, ".")}@example.com`,
                age: 30,
                gender: "Other" as const,
                plan: "free" as const,
                memberSince: TODAY,
                referralCount: 0,
                history: [],
              },
              ...prev.patients,
            ];
        return {
          ...prev,
          patients,
          appointments: [...prev.appointments, newApt],
        };
      });

      showToast(
        `${aptNum} booked — Queue #${newApt.queueNumber}${
          input.isMemberReferral ? " (₹0 Referral)" : ""
        }`
      );
      return newApt;
    },
    [state.doctors, state.patients, state.appointments, showToast]
  );

  const verifyAppointment = useCallback(
    (appointmentId: string) => {
      setState((prev) => ({
        ...prev,
        appointments: prev.appointments.map((a) =>
          a.id === appointmentId ? { ...a, status: "waiting" } : a
        ),
      }));
      showToast("Online booking verified & moved to Waiting Queue");
    },
    [showToast]
  );

  const toggleMemberReferral = useCallback(
    (appointmentId: string, referrerName?: string) => {
      setState((prev) => ({
        ...prev,
        appointments: prev.appointments.map((a) => {
          if (a.id !== appointmentId) return a;
          const doc = prev.doctors.find((d) => d.id === a.doctorId);
          const nextReferral = !a.isMemberReferral;
          return {
            ...a,
            isMemberReferral: nextReferral,
            referredByMemberName: nextReferral
              ? referrerName || a.referredByMemberName || "Aarav Sharma"
              : undefined,
            consultationFee: nextReferral ? 0 : doc?.consultationFee ?? 500,
          };
        }),
      }));
      showToast("Updated Paid Member Referral fee");
    },
    [showToast]
  );

  const updateAssumeTime = useCallback(
    (appointmentId: string, mins: number | null) => {
      setState((prev) => ({
        ...prev,
        appointments: prev.appointments.map((a) =>
          a.id === appointmentId ? { ...a, assumeTimeMins: mins } : a
        ),
      }));
      showToast(
        mins === null
          ? "Assume Time cleared"
          : `Assume Time updated to ${mins} mins`
      );
    },
    [showToast]
  );

  const setAppointmentStatus = useCallback(
    (appointmentId: string, status: Appointment["status"]) => {
      setState((prev) => ({
        ...prev,
        appointments: prev.appointments.map((a) =>
          a.id === appointmentId ? { ...a, status } : a
        ),
      }));
    },
    []
  );

  const updateDoctorNotes = useCallback(
    (appointmentId: string, diagnosis: string, notes: string) => {
      setState((prev) => ({
        ...prev,
        appointments: prev.appointments.map((a) =>
          a.id === appointmentId ? { ...a, diagnosis, notes } : a
        ),
      }));
    },
    []
  );

  const addChargeToAppointment = useCallback(
    (appointmentId: string, label: string, amount: number) => {
      if (!label.trim() || amount <= 0) return;
      setState((prev) => ({
        ...prev,
        appointments: prev.appointments.map((a) =>
          a.id === appointmentId
            ? {
                ...a,
                charges: [
                  ...a.charges,
                  { id: `chg-${Date.now()}`, label: label.trim(), amount },
                ],
              }
            : a
        ),
      }));
      showToast(`Added charge: ${label} (₹${amount})`);
    },
    [showToast]
  );

  const removeChargeFromAppointment = useCallback(
    (appointmentId: string, chargeId: string) => {
      setState((prev) => ({
        ...prev,
        appointments: prev.appointments.map((a) =>
          a.id === appointmentId
            ? { ...a, charges: a.charges.filter((c) => c.id !== chargeId) }
            : a
        ),
      }));
    },
    []
  );

  const addMedicineToAppointment = useCallback(
    (appointmentId: string, medicineId: string, qty = 1) => {
      setState((prev) => {
        const med = prev.medicines.find((m) => m.id === medicineId);
        if (!med || med.stock < qty) {
          return prev;
        }
        return {
          ...prev,
          medicines: prev.medicines.map((m) =>
            m.id === medicineId ? { ...m, stock: m.stock - qty } : m
          ),
          appointments: prev.appointments.map((a) => {
            if (a.id !== appointmentId) return a;
            const existing = a.medicines.find(
              (item) => item.medicineId === medicineId
            );
            const medicines = existing
              ? a.medicines.map((item) =>
                  item.medicineId === medicineId
                    ? { ...item, qty: item.qty + qty }
                    : item
                )
              : [
                  ...a.medicines,
                  {
                    medicineId: med.id,
                    name: med.name,
                    qty,
                    unitPrice: med.price,
                  },
                ];
            return { ...a, medicines };
          }),
        };
      });
      showToast("Medicine added & stock deducted");
    },
    [showToast]
  );

  const removeMedicineFromAppointment = useCallback(
    (appointmentId: string, medicineId: string) => {
      setState((prev) => {
        const apt = prev.appointments.find((a) => a.id === appointmentId);
        const removed = apt?.medicines.find((m) => m.medicineId === medicineId);
        if (!removed) return prev;
        return {
          ...prev,
          medicines: prev.medicines.map((m) =>
            m.id === medicineId ? { ...m, stock: m.stock + removed.qty } : m
          ),
          appointments: prev.appointments.map((a) =>
            a.id === appointmentId
              ? {
                  ...a,
                  medicines: a.medicines.filter(
                    (m) => m.medicineId !== medicineId
                  ),
                }
              : a
          ),
        };
      });
      showToast("Medicine removed & stock restored");
    },
    [showToast]
  );

  const completeAppointment: ClinicContextValue["completeAppointment"] =
    useCallback(
      (appointmentId, followUp) => {
        setState((prev) => {
          const apt = prev.appointments.find((a) => a.id === appointmentId);
          if (!apt) return prev;
          const patient = prev.patients.find((p) => p.id === apt.patientId);
          const isPaidMember = patient?.plan === "paid";
          const totals = calcAppointmentTotal(
            apt.consultationFee,
            apt.charges,
            apt.medicines,
            isPaidMember
          );

          const historyEntry = {
            id: `hist-${Date.now()}`,
            date: apt.date,
            doctorId: apt.doctorId,
            doctorName: apt.doctorName,
            complaint: apt.reason,
            diagnosis: apt.diagnosis || "General evaluation completed",
            notes: apt.notes || "Follow prescribed regimen.",
            charges: [
              {
                id: `c-${Date.now()}`,
                label: apt.isMemberReferral
                  ? "Consultation (Paid Member Referral)"
                  : "Consultation Fee",
                amount: apt.consultationFee,
              },
              ...apt.charges,
            ],
            medicines: apt.medicines,
            totalAmount: totals.grandTotal,
            followUpDate: followUp?.date,
          };

          let nextAppointments = prev.appointments.map((a) =>
            a.id === appointmentId
              ? {
                  ...a,
                  status: "completed" as const,
                  assumeTimeMins: 0,
                  followUpRequested: Boolean(followUp),
                  followUpSuggestedDate: followUp?.date,
                  followUpMode: followUp?.mode,
                }
              : a
          );

          let nextFollowUps = prev.followUpRequests;

          if (followUp?.mode === "direct") {
            const maxQ = nextAppointments.reduce(
              (m, a) => Math.max(m, a.queueNumber),
              0
            );
            nextAppointments = [
              ...nextAppointments,
              {
                id: `apt-fu-${Date.now()}`,
                appointmentNumber: `APT-${2044 + nextAppointments.length}`,
                queueNumber: maxQ + 1,
                patientId: apt.patientId,
                patientName: apt.patientName,
                patientPhone: apt.patientPhone,
                doctorId: apt.doctorId,
                doctorName: apt.doctorName,
                date: followUp.date,
                slot: "11:00 AM",
                source: "followup",
                reason: followUp.reason || `Follow-up for: ${apt.reason}`,
                status: "waiting",
                assumeTimeMins: null,
                isMemberReferral: false,
                consultationFee:
                  prev.doctors.find((d) => d.id === apt.doctorId)
                    ?.consultationFee ?? 500,
                charges: [],
                medicines: [],
                diagnosis: "",
                notes: "",
                paymentMethod: "none",
                paymentStatus: "unpaid",
                createdAt: new Date().toISOString(),
              },
            ];
          } else if (followUp?.mode === "receptionist") {
            nextFollowUps = [
              {
                id: `fur-${Date.now()}`,
                patientId: apt.patientId,
                patientName: apt.patientName,
                doctorId: apt.doctorId,
                doctorName: apt.doctorName,
                suggestedDate: followUp.date,
                reason: followUp.reason || `Follow-up for: ${apt.reason}`,
                status: "pending",
                createdAt: new Date().toISOString(),
              },
              ...nextFollowUps,
            ];
          }

          return {
            ...prev,
            appointments: nextAppointments,
            followUpRequests: nextFollowUps,
            patients: prev.patients.map((p) =>
              p.id === apt.patientId
                ? { ...p, history: [historyEntry, ...p.history] }
                : p
            ),
          };
        });
        showToast(
          followUp
            ? followUp.mode === "direct"
              ? "Session completed & follow-up booked directly!"
              : "Session completed & follow-up sent to Receptionist!"
            : "Session completed & added to patient history"
        );
      },
      [showToast]
    );

  const submitPatientPayment = useCallback(
    (appointmentId: string, method: PaymentMethod, upiRef?: string) => {
      setState((prev) => ({
        ...prev,
        appointments: prev.appointments.map((a) =>
          a.id === appointmentId
            ? {
                ...a,
                paymentMethod: method,
                paymentStatus:
                  method === "upi" ? "pending_verification" : "unpaid",
                upiRef:
                  method === "upi"
                    ? upiRef?.trim() || `UPI${Date.now().toString().slice(-8)}`
                    : undefined,
              }
            : a
        ),
      }));
      showToast(
        method === "upi"
          ? "UPI submitted — waiting for Receptionist verification"
          : "Offline Cash selected — please pay at Reception"
      );
    },
    [showToast]
  );

  const markPaymentPaid = useCallback(
    (appointmentId: string) => {
      setState((prev) => ({
        ...prev,
        appointments: prev.appointments.map((a) =>
          a.id === appointmentId ? { ...a, paymentStatus: "paid" } : a
        ),
      }));
      showToast("Payment verified & marked Paid");
    },
    [showToast]
  );

  const logEmergencyCall: ClinicContextValue["logEmergencyCall"] = useCallback(
    (input) => {
      const entry: EmergencyCall = {
        id: `em-${Date.now()}`,
        callerName: input.callerName,
        phone: input.phone,
        reason: input.reason,
        assignedDoctorId: input.assignedDoctorId,
        fee: state.settings.emergencyCallFee,
        upiRef: input.upiRef || `UPI${Date.now().toString().slice(-8)}`,
        paymentStatus: "pending_verification",
        callStatus: "logged",
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        emergencyCalls: [entry, ...prev.emergencyCalls],
      }));
      showToast("Emergency paid call logged");
    },
    [state.settings.emergencyCallFee, showToast]
  );

  const markEmergencyPaid = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        emergencyCalls: prev.emergencyCalls.map((c) =>
          c.id === id
            ? { ...c, paymentStatus: "paid", callStatus: "connected" }
            : c
        ),
      }));
      showToast("Emergency call marked Paid & connected to Doctor");
    },
    [showToast]
  );

  const setEmergencyStatus = useCallback(
    (id: string, callStatus: EmergencyCall["callStatus"]) => {
      setState((prev) => ({
        ...prev,
        emergencyCalls: prev.emergencyCalls.map((c) =>
          c.id === id ? { ...c, callStatus } : c
        ),
      }));
    },
    []
  );

  const bookFromFollowUpRequest = useCallback(
    (requestId: string) => {
      const req = state.followUpRequests.find((r) => r.id === requestId);
      if (!req) return;
      const pat = state.patients.find((p) => p.id === req.patientId);
      bookAppointment({
        patientId: req.patientId,
        patientName: req.patientName,
        patientPhone: pat?.phone ?? "+91 90000 00000",
        doctorId: req.doctorId,
        date: req.suggestedDate,
        slot: "11:30 AM",
        reason: req.reason,
        source: "followup",
        status: "waiting",
      });
      setState((prev) => ({
        ...prev,
        followUpRequests: prev.followUpRequests.map((r) =>
          r.id === requestId ? { ...r, status: "booked" } : r
        ),
      }));
    },
    [state.followUpRequests, state.patients, bookAppointment]
  );

  const upgradePatientPlan = useCallback(
    (patientId: string) => {
      setState((prev) => ({
        ...prev,
        patients: prev.patients.map((p) =>
          p.id === patientId
            ? { ...p, plan: "paid", memberExpiresAt: "2027-01-20" }
            : p
        ),
      }));
      showToast("Upgraded to 1-Month Paid Membership!");
    },
    [showToast]
  );

  const addReview = useCallback(
    (
      patientName: string,
      rating: number,
      comment: string,
      isPaidMember: boolean
    ) => {
      setState((prev) => ({
        ...prev,
        reviews: [
          {
            id: `rev-${Date.now()}`,
            patientName,
            rating,
            comment,
            date: TODAY,
            planBadge: isPaidMember ? "Paid Member" : "Verified Patient",
          },
          ...prev.reviews,
        ],
      }));
      showToast("Thank you! Your review is live on Home Page.");
    },
    [showToast]
  );

  const createStaffMember: ClinicContextValue["createStaffMember"] =
    useCallback(
      (input) => {
        const prefix =
          input.role === "receptionist"
            ? "REC"
            : input.role === "owner"
            ? "OWN"
            : "DOC";
        const newStaff: StaffMember = {
          id: `stf-${Date.now()}`,
          staffCode: `${prefix}-0${state.staff.length + 1}`,
          name: input.name,
          role: input.role,
          active: true,
          attendanceToday: "present",
          presentDaysThisMonth: 1,
          monthlySalary: input.monthlySalary,
          lastPaidDate: "Pending",
          paidThisMonth: false,
        };
        setState((prev) => ({ ...prev, staff: [...prev.staff, newStaff] }));
        showToast(`Created Staff ID: ${newStaff.staffCode}`);
      },
      [state.staff.length, showToast]
    );

  const toggleStaffActive = useCallback(
    (staffId: string) => {
      setState((prev) => ({
        ...prev,
        staff: prev.staff.map((s) =>
          s.id === staffId ? { ...s, active: !s.active } : s
        ),
      }));
      showToast("Staff active status updated");
    },
    [showToast]
  );

  const updateStaffAttendance = useCallback(
    (staffId: string, attendanceToday: StaffMember["attendanceToday"]) => {
      setState((prev) => ({
        ...prev,
        staff: prev.staff.map((s) =>
          s.id === staffId ? { ...s, attendanceToday } : s
        ),
      }));
      showToast("Attendance updated");
    },
    [showToast]
  );

  const markStaffPaid = useCallback(
    (staffId: string) => {
      setState((prev) => ({
        ...prev,
        staff: prev.staff.map((s) =>
          s.id === staffId
            ? { ...s, paidThisMonth: true, lastPaidDate: TODAY }
            : s
        ),
      }));
      showToast("Salary marked Paid");
    },
    [showToast]
  );

  const updateMedicineStock = useCallback(
    (medicineId: string, delta: number) => {
      setState((prev) => ({
        ...prev,
        medicines: prev.medicines.map((m) =>
          m.id === medicineId
            ? { ...m, stock: Math.max(0, m.stock + delta) }
            : m
        ),
      }));
    },
    []
  );

  const addMedicine = useCallback(
    (input: Omit<Medicine, "id">) => {
      setState((prev) => ({
        ...prev,
        medicines: [
          ...prev.medicines,
          { ...input, id: `med-${Date.now()}` },
        ],
      }));
      showToast(`Added ${input.name} to inventory`);
    },
    [showToast]
  );

  const updateSettings = useCallback(
    (partial: Partial<ClinicSettings>) => {
      setState((prev) => ({
        ...prev,
        settings: { ...prev.settings, ...partial },
      }));
      showToast("Clinic settings saved & reflected live");
    },
    [showToast]
  );

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_CLINIC_STATE);
    showToast("Demo data reset to defaults");
  }, [showToast]);

  return (
    <ClinicContext.Provider
      value={{
        state,
        hydrated,
        toast,
        clearToast,
        showToast,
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
        signupPatient,
        logout,
        switchOwnerView,
        bookAppointment,
        verifyAppointment,
        toggleMemberReferral,
        updateAssumeTime,
        setAppointmentStatus,
        updateDoctorNotes,
        addChargeToAppointment,
        removeChargeFromAppointment,
        addMedicineToAppointment,
        removeMedicineFromAppointment,
        completeAppointment,
        submitPatientPayment,
        markPaymentPaid,
        logEmergencyCall,
        markEmergencyPaid,
        setEmergencyStatus,
        bookFromFollowUpRequest,
        upgradePatientPlan,
        addReview,
        createStaffMember,
        toggleStaffActive,
        updateStaffAttendance,
        markStaffPaid,
        updateMedicineStock,
        addMedicine,
        updateSettings,
        resetDemoData,
      }}
    >
      {children}
    </ClinicContext.Provider>
  );
}

export function useClinic() {
  const ctx = useContext(ClinicContext);
  if (!ctx) throw new Error("useClinic must be used within ClinicProvider");
  return ctx;
}
