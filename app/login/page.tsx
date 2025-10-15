"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleCredentialsLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.ok) {
      router.push("/dashboard");
    } else {
      alert("Invalid email or password");
    }
    setLoading(false);
  };

  const handleGoogleLogin = async () => {
    await signIn("google", { callbackUrl: "/dashboard" });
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
        href="/"
        className="absolute top-6 left-6 z-20 text-white hover:text-purple-300 transition font-sans font-semibold flex items-center gap-2"
      >
        ← Back to Home
      </Link>

      {/* Login Form Container */}
      <div className="relative bg-white/20 backdrop-blur-md rounded-3xl p-8 flex flex-col gap-6 w-full max-w-md mx-4 border border-white/30">
        <h1
          className="text-4xl font-extrabold text-white text-center"
          style={{ fontFamily: "'Bitter', serif" }}
        >
          StudyBloom🌷
        </h1>

        <p className="text-white text-center font-sans text-lg">
          Welcome back to your study community
        </p>

        {/* Google Sign In */}
        <button
          onClick={handleGoogleLogin}
          className="bg-red-600 text-white font-bold py-3 rounded-full shadow-lg hover:bg-red-700 transition flex items-center justify-center gap-2 w-full"
        >
          <span>Sign in with Google</span>
        </button>

        {/* Divider */}
        <div className="relative flex items-center justify-center my-2">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/40"></div>
          </div>
          <div className="relative bg-transparent px-4">
            <span className="text-white/80 text-sm bg-transparent">or continue with email</span>
          </div>
        </div>

        {/* Email/Password Form */}
        <form className="flex flex-col gap-4" onSubmit={handleCredentialsLogin}>
          <div>
            <input
              type="email"
              placeholder="Email address"
              required
              className="w-full px-4 py-3 rounded-full bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="Password"
              required
              className="w-full px-4 py-3 rounded-full bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Forgot Password Link */}
          <div className="text-right -mt-2">
            <Link href="/forgot-password" className="text-white/80 text-sm hover:text-purple-300 transition">
              Forgot your password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-purple-600 text-white font-bold py-3 rounded-full shadow-lg hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed w-full"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
        {/* Forgot Password Link */}
        <div className="text-right -mt-2">
          <Link href="/forgot-password" className="text-white/80 text-sm hover:text-purple-300 transition">
            Forgot your password?
          </Link>
        </div>
        {/* Sign Up Link */}
        <div className="text-center text-white font-sans">
          <span className="opacity-80">Don't have an account? </span>
          <Link href="/signup" className="underline hover:text-purple-300 transition">
            Sign Up
          </Link>
        </div>
      </div>
    </main>
  );
}