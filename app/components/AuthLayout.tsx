"use client";
import { ReactNode } from "react";
import Link from "next/link";

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
  footerText: string;
  footerLink: string;
  footerLinkText: string;
}

export default function AuthLayout({
  children,
  title,
  subtitle,
  footerText,
  footerLink,
  footerLinkText
}: AuthLayoutProps) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-10"
        style={{ backgroundImage: "url('/space2.jpeg')" }}
      />
      <div className="fixed inset-0 bg-black/30 -z-10"></div>

      {/* Back Button */}
      <Link 
        href="/"
        className="absolute top-6 left-6 z-20 text-white hover:text-purple-300 transition font-sans font-semibold flex items-center gap-2"
      >
        ← Back to Home
      </Link>

      {/* Auth Form Container */}
      <div className="relative bg-white/20 backdrop-blur-md rounded-3xl p-8 flex flex-col gap-6 w-full max-w-md mx-4 border border-white/30">
        <h1
          className="text-4xl font-extrabold text-white text-center"
          style={{ fontFamily: "'Bitter', serif" }}
        >
          StudyBloom🌷
        </h1>

        <p className="text-white text-center font-sans text-lg">
          {subtitle}
        </p>

        {children}

        {/* Footer Link */}
        <div className="text-center text-white font-sans">
          <span className="opacity-80">{footerText} </span>
          <Link href={footerLink} className="underline hover:text-purple-300 transition">
            {footerLinkText}
          </Link>
        </div>
      </div>
    </main>
  );
}