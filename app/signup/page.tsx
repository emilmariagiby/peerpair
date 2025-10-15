"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import AuthLayout from "../components/AuthLayout";
import { AuthForm } from "../components/AuthForm";
import { AuthInput } from "../components/AuthInput";
import { AuthDivider } from "../components/AuthDivider";
import { GoogleAuthButton } from "../components/GoogleAuthButton";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          name,
        }),
      });

      if (res.ok) {
        // Auto login after signup
        const result = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });

        if (result?.ok) {
          // Redirect to dashboard on successful login
          router.push("/dashboard");
          return;
        } else {
          // If auto-login fails, redirect to login page
          alert("Account created! Please log in.");
          router.push("/login");
        }
      } else {
        const error = await res.json();
        alert(error.message || "Something went wrong");
      }
    } catch (error) {
      console.error("Signup error:", error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    await signIn("google", { callbackUrl: "/dashboard" });
  };

  return (
    <AuthLayout
      title="StudyBloom🌷"
      subtitle="Join our study community"
      footerText="Already have an account?"
      footerLink="/login"
      footerLinkText="Login"
    >
      <GoogleAuthButton onClick={handleGoogleSignup} text="Sign Up with Google" />
      
      <AuthDivider />

      <AuthForm onSubmit={handleSubmit} submitText="Create Account" loading={loading}>
        <AuthInput
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <AuthInput
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <AuthInput
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </AuthForm>
    </AuthLayout>
  );
}