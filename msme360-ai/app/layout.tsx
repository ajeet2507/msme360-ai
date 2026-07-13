// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthProvider";
// import ThemeProvider and Toaster if they exist elsewhere

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | MSME360 AI",
    default: "MSME360 AI — Financial Health Intelligence for Indian MSMEs",
  },
  description:
    "AI-powered financial health scoring platform for Indian MSMEs. Analyze GST, bank statements, EPFO, and UPI data to get actionable insights.",
  keywords: ["MSME", "financial health", "GST", "AI", "IDBI Bank", "fintech"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
