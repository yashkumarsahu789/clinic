import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClinicProvider } from "@/context/ClinicContext";
import { GuidedTour } from "@/components/GuidedTour";
import { Toast } from "@/components/Toast";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "ArogyaCare — Multispeciality Clinic Management Platform",
  description:
    "Modern clinical SaaS platform for appointments, live token queues, doctor consultation workspaces, digital prescriptions, billing, and clinic operations.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased">
        <ClinicProvider>
          {children}
          <GuidedTour />
          <Toast />
        </ClinicProvider>
      </body>
    </html>
  );
}
