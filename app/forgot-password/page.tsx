"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      
      if (res.ok) {
        setMessage("✅ " + data.message);
      } else {
        setMessage("❌ " + data.message);
      }
    } catch (error) {
      setMessage("❌ Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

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
        href="/login"
        className="absolute top-6 left-6 z-20 text-white hover:text-purple-300 transition font-sans font-semibold flex items-center gap-2"
      >
        ← Back to Login
      </Link>

      {/* Forgot Password Form */}
      <div className="relative bg-white/20 backdrop-blur-md rounded-3xl p-8 flex flex-col gap-6 w-full max-w-md mx-4 border border-white/30">
        <h1
          className="text-4xl font-extrabold text-white text-center"
          style={{ fontFamily: "'Bitter', serif" }}
        >
          StudyBloom🌷
        </h1>

        <p className="text-white text-center font-sans text-lg">
          Reset your password
        </p>

        <p className="text-white/80 text-center font-sans text-sm -mt-4">
          Enter your email and we'll send you a reset link
        </p>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div>
            <input
              type="email"
              placeholder="Enter your email address"
              required
              className="w-full px-4 py-3 rounded-full bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-purple-600 text-white font-bold py-3 rounded-full shadow-lg hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed w-full"
          >
            {loading ? "📧 Sending..." : "Send Reset Link"}
          </button>
        </form>

        {message && (
          <div className={`text-center text-sm p-4 rounded-lg ${
            message.includes("✅") 
              ? "bg-green-500/20 text-green-300 border border-green-500/30" 
              : "bg-red-500/20 text-red-300 border border-red-500/30"
          }`}>
            {message}
          </div>
        )}

        {/* Login Link */}
        <div className="text-center text-white font-sans">
          <span className="opacity-80">Remember your password? </span>
          <Link href="/login" className="underline hover:text-purple-300 transition">
            Back to Login
          </Link>
        </div>
      </div>
    </main>
  );
}