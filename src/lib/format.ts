export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function calcAppointmentTotal(
  consultationFee: number,
  charges: { amount: number }[],
  medicines: { qty: number; unitPrice: number }[],
  isPaidMember = false
): {
  consultationFee: number;
  chargesTotal: number;
  medicinesRawTotal: number;
  memberDiscount: number;
  medicinesTotal: number;
  grandTotal: number;
} {
  const chargesTotal = charges.reduce((sum, c) => sum + c.amount, 0);
  const medicinesRawTotal = medicines.reduce(
    (sum, m) => sum + m.qty * m.unitPrice,
    0
  );
  const memberDiscount = isPaidMember ? Math.round(medicinesRawTotal * 0.1) : 0;
  const medicinesTotal = medicinesRawTotal - memberDiscount;
  return {
    consultationFee,
    chargesTotal,
    medicinesRawTotal,
    memberDiscount,
    medicinesTotal,
    grandTotal: consultationFee + chargesTotal + medicinesTotal,
  };
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function statusLabel(status: string): string {
  const map: Record<string, string> = {
    pending_verification: "Pending Verification",
    waiting: "Waiting",
    in_consultation: "In Consultation",
    completed: "Completed",
    cancelled: "Cancelled",
    unpaid: "Unpaid",
    paid: "Paid",
    logged: "Logged",
    connected: "Connected",
  };
  return map[status] ?? status;
}
