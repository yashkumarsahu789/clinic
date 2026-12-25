export type Role =
  | "patient"
  | "receptionist"
  | "doctor"
  | "owner"
  | "owner_doctor";

export type AppointmentSource = "online" | "walkin" | "followup";
export type AppointmentStatus =
  | "pending_verification"
  | "waiting"
  | "in_consultation"
  | "completed"
  | "cancelled";

export type PaymentMethod = "upi" | "cash" | "none";
export type PaymentStatus = "unpaid" | "pending_verification" | "paid";

export interface SessionMedicineItem {
  medicineId: string;
  name: string;
  qty: number;
  unitPrice: number;
}

export interface SessionCharge {
  id: string;
  label: string;
  amount: number;
}

export interface SessionHistoryEntry {
  id: string;
  date: string;
  doctorId: string;
  doctorName: string;
  complaint: string;
  diagnosis: string;
  notes: string;
  charges: SessionCharge[];
  medicines: SessionMedicineItem[];
  totalAmount: number;
  followUpDate?: string;
}

export interface Patient {
  id: string;
  name: string;
  phone: string;
  email: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  plan: "free" | "paid";
  memberSince: string;
  memberExpiresAt?: string;
  referralCount: number;
  history: SessionHistoryEntry[];
}

export interface Doctor {
  id: string;
  name: string;
  qualification: string;
  specialization: string;
  experienceYears: number;
  schedule: string;
  consultationFee: number;
  room: string;
  avatarInitials: string;
  image?: string;
  availabilityBadge?: string;
  isOwnerDoctor?: boolean;
  // Note: personal phone & email intentionally omitted per Doctor Privacy rule
}

export interface StaffMember {
  id: string;
  staffCode: string;
  name: string;
  role: "receptionist" | "doctor" | "owner" | "owner_doctor";
  active: boolean;
  attendanceToday: "present" | "absent" | "on_leave";
  presentDaysThisMonth: number;
  monthlySalary: number;
  lastPaidDate: string;
  paidThisMonth: boolean;
  doctorId?: string;
  deskNote?: string;
}

export interface Medicine {
  id: string;
  name: string;
  category: string;
  unit: string;
  price: number;
  stock: number;
  lowStockThreshold: number;
}

export interface Appointment {
  id: string;
  appointmentNumber: string;
  queueNumber: number;
  patientId: string;
  patientName: string;
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  date: string;
  slot: string;
  source: AppointmentSource;
  reason: string;
  status: AppointmentStatus;
  assumeTimeMins: number | null;
  isMemberReferral: boolean;
  referredByMemberName?: string;
  consultationFee: number;
  charges: SessionCharge[];
  medicines: SessionMedicineItem[];
  diagnosis: string;
  notes: string;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  upiRef?: string;
  followUpRequested?: boolean;
  followUpSuggestedDate?: string;
  followUpMode?: "direct" | "receptionist";
  createdAt: string;
}

export interface EmergencyCall {
  id: string;
  callerName: string;
  phone: string;
  reason: string;
  assignedDoctorId: string;
  fee: number;
  upiRef: string;
  paymentStatus: "pending_verification" | "paid";
  callStatus: "logged" | "connected" | "completed";
  createdAt: string;
}

export interface FollowUpRequest {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  suggestedDate: string;
  reason: string;
  status: "pending" | "booked";
  createdAt: string;
}

export interface Review {
  id: string;
  patientName: string;
  rating: number;
  comment: string;
  date: string;
  planBadge: "Verified Patient" | "Paid Member";
}

export interface ClinicSettings {
  clinicName: string;
  tagline: string;
  address: string;
  clinicPhone: string;
  emergencyPhone: string;
  emergencyCallFee: number;
  offersBannerText: string;
  offersBannerActive: boolean;
  paidMembershipPrice: number;
  paidMembershipDuration: string;
  freePlanPerks: string[];
  paidPlanPerks: string[];
  upiId: string;
  upiPayeeName: string;
}

export interface CurrentUser {
  role: Role;
  name: string;
  patientId?: string;
  staffId?: string;
  doctorId?: string;
  activeView?: "owner" | "doctor";
}

export interface ClinicState {
  settings: ClinicSettings;
  doctors: Doctor[];
  patients: Patient[];
  staff: StaffMember[];
  medicines: Medicine[];
  appointments: Appointment[];
  emergencyCalls: EmergencyCall[];
  followUpRequests: FollowUpRequest[];
  reviews: Review[];
  currentUser: CurrentUser | null;
}
