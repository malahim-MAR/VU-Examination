import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppleBottomBar } from "@/components/AppleBottomBar";

export const metadata: Metadata = {
  title: "VU Exam Hub — BS in Software Engineering",
  description:
    "Virtual University BS in Software Engineering exam preparation, study summaries, and interactive MCQ quizzes.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full bg-[#F5F5F7] text-[#1D1D1F] dark:bg-[#0D0E0E] dark:text-[#F5F5F7] font-sans selection:bg-[#3F6B5B]/20">
        {children}
        <AppleBottomBar />
      </body>
    </html>
  );
}
