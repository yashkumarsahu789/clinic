import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClinicProvider } from "@/context/ClinicContext";
import { Navbar } from "@/components/Navbar";
import { GuidedTour } from "@/components/GuidedTour";
import { Toast } from "@/components/Toast";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "CarePulse Clinic — Management Platform Demo",
  description:
    "Phase 1 interactive frontend prototype for clinic queues, billing, staff control, retail medicine stock, and guided buyer tour.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <ClinicProvider>
          <Navbar />
          <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
            {children}
          </main>
          <footer className="mt-12 border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
            CarePulse Multispeciality Clinic · Phase 1 Frontend Prototype (Local Demo Data Only)
          </footer>
          <GuidedTour />
          <Toast />
        </ClinicProvider>
      </body>
    </html>
  );
}
