export interface TourStep {
  id: number;
  title: string;
  route: string;
  targetId: string;
  badge: string;
  summary: string;
  highlights: string[];
  autoRole?: "patient" | "receptionist" | "doctor" | "owner_doctor" | "owner";
  ownerView?: "owner" | "doctor";
}

export const TOUR_STEPS: TourStep[] = [
  {
    id: 1,
    title: "Public Home Page & Privacy",
    route: "/",
    targetId: "tour-home-hero",
    badge: "Public Front",
    summary:
      "Patients land on a trust-first home page with live Offers Banner, Emergency Paid Call contact, Doctor profiles (personal phone/email hidden), and Free vs 1-Month Paid Membership.",
    highlights: [
      "Offers banner is editable live from Owner Panel",
      "Doctors show qualification, schedule & room only",
      "Paid members unlock ₹0 consultation for a referred friend",
    ],
  },
  {
    id: 2,
    title: "2 Separate Login Entry Points",
    route: "/staff-login",
    targetId: "tour-login-arch",
    badge: "Access Control",
    summary:
      "Patient self-signup is completely separated from Owner-controlled Staff Login supporting Receptionist, Doctor, Owner Only, and Owner + Doctor roles.",
    highlights: [
      "Patients self-register via /login or /signup",
      "Staff IDs are created & toggled by Owner only",
      "Demo Quick Login buttons let buyers test any role instantly",
    ],
  },
  {
    id: 3,
    title: "Patient Panel — Live Queue & Assume Time",
    route: "/patient",
    targetId: "tour-patient-queue",
    badge: "Patient Panel",
    summary:
      "Patients see their Appointment #, live Queue #, status, and the Doctor's real-time Assume Time countdown so they never wait blindly.",
    highlights: [
      "Queue # generated for both online & walk-in bookings",
      "Updates live whenever Doctor adjusts Assume Time",
      "Book new appointments & submit verified reviews",
    ],
    autoRole: "patient",
  },
  {
    id: 4,
    title: "Patient Panel — Billing & UPI QR",
    route: "/patient",
    targetId: "tour-patient-billing",
    badge: "Patient Billing",
    summary:
      "Transparent Expense Breakdown separates consultation, treatment charges, and retail medicines (with automatic 10% Paid Member discount), plus Online UPI QR vs Offline Cash.",
    highlights: [
      "No payment gateway required for Phase 1 demo",
      "UPI QR scanner displays clinic UPI ID & reference input",
      "Status stays Pending until Receptionist verifies",
    ],
    autoRole: "patient",
  },
  {
    id: 5,
    title: "Receptionist — Walk-in & Member Referral ₹0",
    route: "/receptionist",
    targetId: "tour-reception-walkin",
    badge: "Receptionist",
    summary:
      "Offline walk-ins use the exact same form to generate Queue # & Appointment #. Receptionists verify online bookings and toggle Paid Member Referral to waive the fee to ₹0.",
    highlights: [
      "Single unified queue for walk-in & online patients",
      "Paid Member accompanying a new customer → ₹0 fee",
      "One-click verification for pending online bookings",
    ],
    autoRole: "receptionist",
  },
  {
    id: 6,
    title: "Receptionist — Payment & Emergency Calls",
    route: "/receptionist",
    targetId: "tour-reception-payments",
    badge: "Front Desk Ops",
    summary:
      "Verify UPI references or Cash received to mark bills Paid, log Emergency Paid Calls, and convert Doctor follow-up requests into booked appointments.",
    highlights: [
      "Click 'Verify & Mark Paid' to update live patient bill",
      "Log urgent phone calls, confirm UPI & connect Doctor",
      "Clear queue of follow-up requests from Doctors",
    ],
    autoRole: "receptionist",
  },
  {
    id: 7,
    title: "Doctor Panel — Queue & Session Continuity",
    route: "/doctor",
    targetId: "tour-doctor-history",
    badge: "Doctor Panel",
    summary:
      "Doctors open any waiting patient and immediately see full previous session history carried forward from earlier visits, plus a quick Receptionist Support card.",
    highlights: [
      "Past complaints, diagnoses, notes & medicines carried over",
      "Zero duplicate questioning during follow-up visits",
      "Built-in Front Desk support card for quick coordination",
    ],
    autoRole: "doctor",
  },
  {
    id: 8,
    title: "Doctor — Charges, Retail Stock & Follow-up",
    route: "/doctor",
    targetId: "tour-doctor-session",
    badge: "Consultation",
    summary:
      "Doctors add treatment charges, select Retail Medicines (live stock auto-deducts), set optional Assume Time, complete the visit, and trigger Dual Follow-up.",
    highlights: [
      "Retail medicine selection updates bill & deducts stock live",
      "Optional Assume Time updates patient's live wait view",
      "Dual Follow-up: book directly OR send to Receptionist",
    ],
    autoRole: "doctor",
  },
  {
    id: 9,
    title: "Owner Panel — Live Clinic & Staff Control",
    route: "/owner",
    targetId: "tour-owner-overview",
    badge: "Owner Control",
    summary:
      "Owners get a bird's-eye dashboard of live clinic revenue, all patients' live/past history, Staff ID creation/activation, and an Owner + Doctor panel switcher.",
    highlights: [
      "Create, activate or deactivate Receptionist & Doctor IDs",
      "Inspect any patient's full live & past medical history",
      "Owner + Doctor users switch seamlessly between views",
    ],
    autoRole: "owner_doctor",
    ownerView: "owner",
  },
  {
    id: 10,
    title: "Owner — Attendance, Salaries & Inventory",
    route: "/owner",
    targetId: "tour-owner-ops",
    badge: "Back Office",
    summary:
      "Manage daily staff attendance, record monthly salary payments, edit the live Home Page Offers Banner, configure membership/UPI settings, and restock medicines.",
    highlights: [
      "Low-stock alerts for clinic retail medicines",
      "Mark attendance Present / On Leave / Absent & pay salary",
      "Offers Banner edits reflect immediately on Home Page",
    ],
    autoRole: "owner_doctor",
    ownerView: "owner",
  },
];
