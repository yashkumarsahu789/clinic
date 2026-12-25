export type TourMode =
  | "overall"
  | "patient"
  | "receptionist"
  | "doctor"
  | "owner"
  | "owner_doctor";

export interface TourOption {
  id: TourMode;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  accent: string;
}

export interface TourStep {
  id: number;
  title: string;
  route: string;
  targetId?: string;
  badge: string;
  summary: string;
  highlights: string[];
  autoRole?: "patient" | "receptionist" | "doctor" | "owner_doctor" | "owner";
  ownerView?: "owner" | "doctor";
}

export const TOUR_OPTIONS: TourOption[] = [
  {
    id: "overall",
    title: "Overall Full Platform Tour",
    subtitle: "All 18 steps · Zero features skipped",
    badge: "Recommended",
    description:
      "End-to-end walkthrough across Public Site, Emergency Triage, Dual Auth, Patient, Receptionist, Doctor, and Owner Command Center.",
    accent: "bg-[#2563EB] text-white",
  },
  {
    id: "patient",
    title: "Patient POV Tour",
    subtitle: "6 steps · Booking to PDF receipt",
    badge: "Patient",
    description:
      "See how a patient discovers doctors, logs in via OTP, books 24-hr slots, tracks live tokens, pays via UPI/Cash, downloads Rx PDFs, and triggers Emergency.",
    accent: "bg-[#0F766E] text-white",
  },
  {
    id: "receptionist",
    title: "Receptionist POV Tour",
    subtitle: "5 steps · Front-desk operations",
    badge: "Receptionist",
    description:
      "Walk through Staff Login, walk-in registration & live token generation, ₹0 Paid Member referral toggle, billing verification, referrals & low-stock alerts.",
    accent: "bg-[#1E40AF] text-white",
  },
  {
    id: "doctor",
    title: "Doctor POV Tour",
    subtitle: "5 steps · Clinical consultation",
    badge: "Doctor",
    description:
      "Explore Waiting/Active/Done queue tabs, 6 vitals strip, clinical assessment, live-stock Prescription Builder, red Allergy Alert & past visit history.",
    accent: "bg-[#0F766E] text-white",
  },
  {
    id: "owner",
    title: "Owner Only POV Tour",
    subtitle: "5 steps · Business intelligence",
    badge: "Owner",
    description:
      "Review 6 executive KPIs, Revenue Trend chart, Department Distribution, Staff ID & salary controls, Recent Transactions, immutable Audit Logs & inventory.",
    accent: "bg-[#0F172A] text-white",
  },
  {
    id: "owner_doctor",
    title: "Owner + Doctor POV Tour",
    subtitle: "6 steps · Dual command switcher",
    badge: "Dual Role",
    description:
      "Full Owner analytics & staff management plus instant 1-click switching into the live Doctor Consultation Workspace.",
    accent: "bg-[#6D28D9] text-white",
  },
];

export const TOUR_STEPS_BY_MODE: Record<TourMode, TourStep[]> = {
  overall: [
    {
      id: 1,
      title: "Public Home Page & Hero Metrics",
      route: "/",
      targetId: "tour-home-hero",
      badge: "Public Site",
      summary:
        "Calm, trustworthy ArogyaCare landing page featuring NABH badge, real clinic photography, 15+ Specialist Doctors, 12 min Avg. Wait Time, and 24/7 Emergency Triage.",
      highlights: [
        "Direct Book Appointment, Patient Login & Staff Portal links",
        "Always-accessible red Emergency button in top header",
      ],
    },
    {
      id: 2,
      title: "Clinical Departments & Services",
      route: "/",
      targetId: "services",
      badge: "Public Site",
      summary:
        "6 integrated departments including General Medicine, Cardiology, Pediatrics, Orthopedics, Diagnostics & Lab, and In-House Pharmacy.",
      highlights: [
        "Clear outpatient scope with integrated diagnostics & pharmacy",
        "1-click 'View all slots' routes directly to booking",
      ],
    },
    {
      id: 3,
      title: "Available Doctors & Privacy Protection",
      route: "/",
      targetId: "doctors",
      badge: "Privacy Rule",
      summary:
        "Displays real specialist portraits, qualifications, experience, transparent ₹ INR fees, and live slot availability — personal phone/email are NEVER shown.",
      highlights: [
        "Real-time availability pill per specialist",
        "Role-protected privacy badge enforced platform-wide",
      ],
    },
    {
      id: 4,
      title: "3-Step Booking Flow & Clinic Timings",
      route: "/",
      targetId: "how-it-works",
      badge: "Public Info",
      summary:
        "Explains Choose Specialist → Verify via OTP → Track Live Token, alongside clinic OPD timings, address, clinic desk phone, and Emergency request CTA.",
      highlights: [
        "Indian locale formatting (24-hr slots, ₹ INR, +91)",
        "Direct link to 24/7 Emergency Triage Protocol",
      ],
    },
    {
      id: 5,
      title: "Patient Login / Signup (OTP Flow)",
      route: "/login",
      badge: "Patient Auth",
      summary:
        "Dedicated self-service Patient Login & Create Account portal with Mobile +91 / Email toggle and interactive Preview State switcher.",
      highlights: [
        "Test Default, OTP Step, Loading, Invalid OTP & Verified states",
        "Instant Demo Login as Aarav Mehta (PT-10482)",
      ],
    },
    {
      id: 6,
      title: "Owner-Controlled Staff Sign In",
      route: "/staff-login",
      targetId: "tour-login-arch",
      badge: "Staff Auth",
      summary:
        "Completely separate clinical portal for Receptionist, Doctor, and Owner roles — secured by Staff ID, password eye-toggle, and TLS 1.3 session badge.",
      highlights: [
        "Staff IDs are issued & toggled by the Clinic Owner only",
        "Clean teal identity separates clinical staff from public auth",
      ],
    },
    {
      id: 7,
      title: "24/7 Emergency Assistance Protocol",
      route: "/emergency",
      badge: "Emergency Flow",
      summary:
        "Dedicated high-contrast red triage workflow with case metadata (EMG-2026-0419), life-threatening disclaimer, and 6 interactive states.",
      highlights: [
        "Switch between Initiation, Confirmation, Connecting, Connected, Failed & Alternative",
        "Logs urgent calls straight into the Receptionist desk",
      ],
    },
    {
      id: 8,
      title: "Patient Dashboard — Live Token & KPIs",
      route: "/patient",
      targetId: "tour-patient-queue",
      badge: "Patient Panel",
      summary:
        "Shows 4 summary KPIs, upcoming appointment details, live Token #A-104, estimated Assume Time wait, Cancel option, and Toggle Empty State demo.",
      highlights: [
        "View Details / Rx PDF opens printable hospital-grade slip",
        "24-hr slot booking panel updates queue live",
      ],
      autoRole: "patient",
    },
    {
      id: 9,
      title: "Patient — Medical History, Billing & UPI",
      route: "/patient",
      targetId: "tour-patient-billing",
      badge: "Patient Billing",
      summary:
        "Private medical history with downloadable Prescription PDFs plus transparent Billing & Invoices supporting Online (Demo UPI QR) and Offline (Cash).",
      highlights: [
        "10% automatic Paid Member discount on pharmacy medicines",
        "Zero gateway fees — Receptionist verifies & marks Paid",
      ],
      autoRole: "patient",
    },
    {
      id: 10,
      title: "Receptionist — Queue, Walk-in & ₹0 Referral",
      route: "/receptionist",
      targetId: "tour-reception-walkin",
      badge: "Reception Desk",
      summary:
        "240px sidebar operations desk with global search, 5 KPIs, Walk-in Registration & Token modal, and 1-click Paid Member Referral (₹0 fee) toggle.",
      highlights: [
        "Unified token queue for online, walk-in & follow-up patients",
        "Check In / In Consultation / View actions on every row",
      ],
      autoRole: "receptionist",
    },
    {
      id: 11,
      title: "Receptionist — Billing, Referrals & Alerts",
      route: "/receptionist",
      targetId: "tour-reception-payments",
      badge: "Front Office",
      summary:
        "Auditable front-desk billing (Record Payment / Print), purple Referral Management cards, and red Pharmacy Inventory low-stock/out-of-stock alerts.",
      highlights: [
        "1-click 'Record Payment' updates patient bill live to Paid",
        "Convert Doctor referral/follow-up requests into booked slots",
      ],
      autoRole: "receptionist",
    },
    {
      id: 12,
      title: "Doctor — Patient Queue & Medical History",
      route: "/doctor",
      targetId: "tour-doctor-history",
      badge: "Doctor Workspace",
      summary:
        "Focused 3-column clinical workspace with Waiting / Active / Done queue tabs, Critical Allergy Alert (Penicillin / Amoxicillin), and past visit continuity.",
      highlights: [
        "Previous diagnoses & prescriptions carried over automatically",
        "High-contrast red Allergy Alert prevents prescribing errors",
      ],
      autoRole: "doctor",
    },
    {
      id: 13,
      title: "Doctor — 6 Vitals, Assessment & Rx Builder",
      route: "/doctor",
      targetId: "tour-doctor-session",
      badge: "Consultation",
      summary:
        "Record BP, Pulse, Temp, SpO2, Weight & Height; fill diagnosis/observations/treatment plan; build prescriptions with live pharmacy stock deduction.",
      highlights: [
        "Adding/removing medicine updates stock & patient bill live",
        "Save Prescription, Generate PDF, Refer Patient & Complete",
      ],
      autoRole: "doctor",
    },
    {
      id: 14,
      title: "Owner — 6 Executive KPIs & Analytics",
      route: "/owner",
      targetId: "tour-owner-overview",
      badge: "Command Center",
      summary:
        "Executive business intelligence with Total Patients, Today's Appointments, Monthly Revenue, Pending Payments, Active Doctors, Completion Rate & charts.",
      highlights: [
        "SVG Revenue Trend line chart (Jul–Dec 2026, live synced)",
        "Department Distribution progress bars + Today/Week/Month toggle",
      ],
      autoRole: "owner_doctor",
      ownerView: "owner",
    },
    {
      id: 15,
      title: "Owner — Staff IDs, Salaries & Access",
      route: "/owner",
      targetId: "tour-owner-ops",
      badge: "Staff Control",
      summary:
        "Issue new Staff IDs, toggle Active/Inactive access instantly, monitor On Duty / On Leave / Absent availability, and mark monthly salaries Paid.",
      highlights: [
        "Full role governance across Receptionist, Doctor & Owner+Doctor",
        "Immediate effect across staff access records",
      ],
      autoRole: "owner_doctor",
      ownerView: "owner",
    },
    {
      id: 16,
      title: "Owner — Transactions, Audit Logs & Stock",
      route: "/owner",
      targetId: "tour-owner-ops",
      badge: "Compliance",
      summary:
        "Track Recent Transactions (UPI/Card/Cash), immutable Security & Audit Logs (who updated Rx / viewed invoices), and 1-click Out-of-Stock restocking.",
      highlights: [
        "Restock Amoxicillin (+25) clears low-stock alert live",
        "Full accountability trail for clinical compliance",
      ],
      autoRole: "owner_doctor",
      ownerView: "owner",
    },
    {
      id: 17,
      title: "Owner + Doctor Instant View Switcher",
      route: "/owner",
      targetId: "tour-doctor-session",
      badge: "Dual Role",
      summary:
        "Clinic owners who also practice medicine switch effortlessly between the Owner Command Center and their live Doctor Consultation Workspace.",
      highlights: [
        "Single login for both business oversight & patient care",
        "Zero page reload or re-authentication needed",
      ],
      autoRole: "owner_doctor",
      ownerView: "doctor",
    },
    {
      id: 18,
      title: "Printable Digital Invoice & Rx PDF",
      route: "/patient",
      targetId: "tour-patient-billing",
      badge: "Paperless Ops",
      summary:
        "Hospital-grade printable receipt & prescription slip available from Patient, Receptionist, and Doctor panels — with clinic letterhead, itemized bill & PAID stamp.",
      highlights: [
        "Built-in @media print stylesheet for clean PDF export",
        "Tour complete! Switch roles or explore freely anytime.",
      ],
      autoRole: "patient",
    },
  ],

  patient: [
    {
      id: 1,
      title: "Discover Departments & Doctors",
      route: "/",
      targetId: "doctors",
      badge: "Patient · 1",
      summary:
        "Browse 6 departments and real specialist portraits with transparent consultation fees and live availability badges (personal contacts stay private).",
      highlights: [
        "NABH Accredited clinic details & OPD timings",
        "1-click Book Consultation from any doctor card",
      ],
    },
    {
      id: 2,
      title: "Secure Mobile OTP Sign In",
      route: "/login",
      badge: "Patient · 2",
      summary:
        "Self-service Patient Login & Create Account with +91 Mobile OTP or Email sign-in, plus interactive Preview State buttons to demo every auth state.",
      highlights: [
        "Default, OTP Step, Loading, Invalid OTP & Verified states",
        "Instant Demo Login as Aarav Mehta",
      ],
    },
    {
      id: 3,
      title: "Live Token & Assume Time Tracking",
      route: "/patient",
      targetId: "tour-patient-queue",
      badge: "Patient · 3",
      summary:
        "Track your Token #A-104, upcoming consultation details, live estimated wait time, and Toggle Empty State directly from your dashboard.",
      highlights: [
        "4 instant summary KPIs at the top",
        "Cancel Appointment or open Rx PDF in 1 click",
      ],
      autoRole: "patient",
    },
    {
      id: 4,
      title: "Book 24-Hour Time Slots",
      route: "/patient",
      targetId: "tour-patient-queue",
      badge: "Patient · 4",
      summary:
        "Pick Department, Doctor, Preferred Date, and 24-hr slot (09:30–16:45) in the right sidebar to generate a live queue token instantly.",
      highlights: [
        "Updates both Patient & Receptionist queues live",
        "Patient Profile card keeps ID & clinic desk handy",
      ],
      autoRole: "patient",
    },
    {
      id: 5,
      title: "Billing, UPI QR & Printable Rx PDF",
      route: "/patient",
      targetId: "tour-patient-billing",
      badge: "Patient · 5",
      summary:
        "Review past Medical History, download Prescription PDFs, and pay pending invoices using Online (Demo UPI QR) or Offline (Cash).",
      highlights: [
        "Automatic 10% Paid Member discount on retail medicines",
        "Clean hospital-grade Print / Save PDF invoice slip",
      ],
      autoRole: "patient",
    },
    {
      id: 6,
      title: "24/7 Emergency Assistance Flow",
      route: "/emergency",
      badge: "Patient · 6",
      summary:
        "When urgent help is needed, patients launch the dedicated red Emergency Protocol with direct dispatch and backup helpline numbers.",
      highlights: [
        "6 interactive triage states from Initiation to Connected",
        "Logs immediately to the clinic Reception Desk",
      ],
    },
  ],

  receptionist: [
    {
      id: 1,
      title: "Dedicated Staff Sign In",
      route: "/staff-login",
      targetId: "tour-login-arch",
      badge: "Reception · 1",
      summary:
        "Sign in securely via the Receptionist role tab with Staff ID (STF-REC-04) issued by the Clinic Owner.",
      highlights: [
        "Separated from public Patient Login",
        "TLS 1.3 encrypted session badge",
      ],
    },
    {
      id: 2,
      title: "Unified Walk-in & Online Queue",
      route: "/receptionist",
      targetId: "tour-reception-walkin",
      badge: "Reception · 2",
      summary:
        "Search patients by Name, ID, or +91 mobile; monitor 5 daily KPIs; register walk-in patients and generate unique daily tokens in seconds.",
      highlights: [
        "Single modal handles Walk-in & Token generation",
        "Check In / In Consultation / View buttons on every row",
      ],
      autoRole: "receptionist",
    },
    {
      id: 3,
      title: "Paid Member Referral (₹0 Fee Toggle)",
      route: "/receptionist",
      targetId: "tour-reception-walkin",
      badge: "Reception · 3",
      summary:
        "When a Paid Member accompanies a new patient, toggle 'Apply ₹0' right in the queue table to waive the consultation fee immediately.",
      highlights: [
        "Reflected live on both Patient bill & Invoice PDF",
        "Purple '₹0 Applied' pill makes it unmistakable",
      ],
      autoRole: "receptionist",
    },
    {
      id: 4,
      title: "Front-Desk Billing & Receipt Printing",
      route: "/receptionist",
      targetId: "tour-reception-payments",
      badge: "Reception · 4",
      summary:
        "Verify UPI references or cash payments with 1 click ('Record Payment') and print official digital receipt slips for patients.",
      highlights: [
        "Auditable billing log updates Pending Payments KPI live",
        "Print button opens hospital-grade invoice modal",
      ],
      autoRole: "receptionist",
    },
    {
      id: 5,
      title: "Referrals & Pharmacy Inventory Alerts",
      route: "/receptionist",
      targetId: "tour-reception-payments",
      badge: "Reception · 5",
      summary:
        "Confirm Doctor referral/follow-up requests into booked slots and spot Low Stock / Out of Stock medicine alerts before shortages hit.",
      highlights: [
        "Color-coded alerts (Low Stock amber, Out of Stock red)",
        "Synced live with Doctor prescriptions & Owner restocks",
      ],
      autoRole: "receptionist",
    },
  ],

  doctor: [
    {
      id: 1,
      title: "Doctor Clinical Sign In",
      route: "/staff-login",
      targetId: "tour-login-arch",
      badge: "Doctor · 1",
      summary:
        "Doctors authenticate via the Staff Portal (STF-DOC-12) — personal phone numbers and email addresses are never exposed publicly.",
      highlights: [
        "Strict clinical access control & privacy",
        "Direct entry into focused consultation workspace",
      ],
    },
    {
      id: 2,
      title: "Waiting / Active / Done Queue Tabs",
      route: "/doctor",
      targetId: "tour-doctor-history",
      badge: "Doctor · 2",
      summary:
        "Filter today's assigned patients across Waiting, Active, and Done tabs and open any chart in a single click.",
      highlights: [
        "Live remaining patient count at the top",
        "Highlights the currently selected token in medical blue",
      ],
      autoRole: "doctor",
    },
    {
      id: 3,
      title: "Critical Allergy Alert & Medical History",
      route: "/doctor",
      targetId: "tour-doctor-history",
      badge: "Doctor · 3",
      summary:
        "Prominent red Critical Allergy Alert (Penicillin / Amoxicillin) sits beside Existing Diagnoses, Current Medications, and Previous Consultations.",
      highlights: [
        "Full visit continuity — zero repeat questioning",
        "Past diagnoses & notes carried forward automatically",
      ],
      autoRole: "doctor",
    },
    {
      id: 4,
      title: "6 Vitals Strip & Clinical Assessment",
      route: "/doctor",
      targetId: "tour-doctor-session",
      badge: "Doctor · 4",
      summary:
        "Capture BP, Pulse, Temp, SpO2, Weight, and Height alongside Chief Complaint, Diagnosis, Symptoms/Notes, Treatment Plan, and Follow-up Date.",
      highlights: [
        "Compact, distraction-free clinical minimalism",
        "Instant autosave in live session state",
      ],
      autoRole: "doctor",
    },
    {
      id: 5,
      title: "Prescription Builder, PDF & Referral",
      route: "/doctor",
      targetId: "tour-doctor-session",
      badge: "Doctor · 5",
      summary:
        "Add medicines directly from live pharmacy inventory (auto-deducts stock & updates patient bill), generate PDF prescriptions, refer patients, or complete visits.",
      highlights: [
        "Removing a medicine instantly restores stock count",
        "1-click Refer Patient sends request straight to Reception",
      ],
      autoRole: "doctor",
    },
  ],

  owner: [
    {
      id: 1,
      title: "Executive Owner Portal Access",
      route: "/staff-login",
      targetId: "tour-login-arch",
      badge: "Owner · 1",
      summary:
        "Centralized Staff Portal where the Clinic Owner controls every Receptionist, Doctor, and dual-role account.",
      highlights: [
        "Only authorized staff can authenticate",
        "Full auditability across clinic modules",
      ],
    },
    {
      id: 2,
      title: "6 Executive KPIs & Date Range Toggle",
      route: "/owner",
      targetId: "tour-owner-overview",
      badge: "Owner · 2",
      summary:
        "Monitor Total Patients, Today's Appointments, Monthly Revenue, Pending Payments, Active Doctors, and Completion Rate with Today/Week/Month filters.",
      highlights: [
        "Tabular-num aligned INR & growth metrics",
        "Live synced with front-desk payments",
      ],
      autoRole: "owner",
    },
    {
      id: 3,
      title: "Revenue Trend & Department Distribution",
      route: "/owner",
      targetId: "tour-owner-overview",
      badge: "Owner · 3",
      summary:
        "Visual SVG Revenue Trend curve (Jul–Dec 2026) paired with live Department Distribution progress bars across General Medicine, Cardiology, Pediatrics & Orthopedics.",
      highlights: [
        "Clean vector chart — crisp on every screen size",
        "Instant business insight at a glance",
      ],
      autoRole: "owner",
    },
    {
      id: 4,
      title: "Staff IDs, Availability & Salaries",
      route: "/owner",
      targetId: "tour-owner-ops",
      badge: "Owner · 4",
      summary:
        "Create new Staff IDs (+ Add Staff), toggle Active/Inactive access, view On Duty/On Leave status, and mark monthly salaries Paid.",
      highlights: [
        "Supports Receptionist, Doctor & Owner+Doctor roles",
        "Zero IT dependency for onboarding staff",
      ],
      autoRole: "owner",
    },
    {
      id: 5,
      title: "Transactions, Audit Logs & Restock",
      route: "/owner",
      targetId: "tour-owner-ops",
      badge: "Owner · 5",
      summary:
        "Review Recent Transactions (UPI/Card/Cash), immutable Security & Audit Logs, and Pharmacy Inventory counts with 1-click Out-of-Stock restocking.",
      highlights: [
        "Restock Amoxicillin (+25) clears shortages immediately",
        "Tracks who updated Rx or viewed billing invoices",
      ],
      autoRole: "owner",
    },
  ],

  owner_doctor: [
    {
      id: 1,
      title: "Owner Command Center KPIs",
      route: "/owner",
      targetId: "tour-owner-overview",
      badge: "Dual · 1",
      summary:
        "Start in Executive Business Intelligence mode with 6 real-time KPIs spanning patients, appointments, revenue, doctors, and completion rate.",
      highlights: [
        "Single sign-in covers both clinic ownership & medicine",
        "Clean sidebar navigation across 6 operational modules",
      ],
      autoRole: "owner_doctor",
      ownerView: "owner",
    },
    {
      id: 2,
      title: "Revenue Trend & Department Mix",
      route: "/owner",
      targetId: "tour-owner-overview",
      badge: "Dual · 2",
      summary:
        "Inspect the Jul–Dec 2026 Revenue Trend curve alongside Department Distribution bars to optimize specialist schedules.",
      highlights: [
        "Today's paid bills sync into monthly revenue live",
        "Responsive layout adapts cleanly to tablet & mobile",
      ],
      autoRole: "owner_doctor",
      ownerView: "owner",
    },
    {
      id: 3,
      title: "Staff Control & Salary Management",
      route: "/owner",
      targetId: "tour-owner-ops",
      badge: "Dual · 3",
      summary:
        "Issue new Staff IDs, toggle active access, monitor attendance, and pay salaries right from the Command Center.",
      highlights: [
        "Full control over Receptionist & Doctor accounts",
        "Immutable Security & Audit Logs below",
      ],
      autoRole: "owner_doctor",
      ownerView: "owner",
    },
    {
      id: 4,
      title: "Inventory Alerts & Instant Restock",
      route: "/owner",
      targetId: "tour-owner-ops",
      badge: "Dual · 4",
      summary:
        "Catch Low Stock and Out of Stock medicines immediately and restock with 1 click so consultations never stall.",
      highlights: [
        "Synced live with Doctor Prescription Builder",
        "Prevents missed pharmacy revenue",
      ],
      autoRole: "owner_doctor",
      ownerView: "owner",
    },
    {
      id: 5,
      title: "Switch to Doctor Consultation View",
      route: "/owner",
      targetId: "tour-doctor-history",
      badge: "Dual · 5",
      summary:
        "With 1 click in the sidebar, Dr. Ananya Sharma switches seamlessly into her live Doctor Consultation Workspace — Allergy Alert, History & Queue included.",
      highlights: [
        "No logout or second login required",
        "Full patient continuity inside the same workspace",
      ],
      autoRole: "owner_doctor",
      ownerView: "doctor",
    },
    {
      id: 6,
      title: "Consult, Prescribe & Print Rx PDF",
      route: "/owner",
      targetId: "tour-doctor-session",
      badge: "Dual · 6",
      summary:
        "Capture 6 vitals, complete clinical assessments, add medicines with live stock deduction, generate PDF Rx slips, and switch back to Owner View anytime.",
      highlights: [
        "True end-to-end control for practicing clinic owners",
        "Use the floating Guided Tour button anytime to replay",
      ],
      autoRole: "owner_doctor",
      ownerView: "doctor",
    },
  ],
};

// Backwards-compatible default export
export const TOUR_STEPS = TOUR_STEPS_BY_MODE.overall;
