"use client";
import { ReactNode } from "react";

interface AuthFormProps {
  children: ReactNode;
  onSubmit: (e: React.FormEvent) => void;
  submitText: string;
  loading?: boolean;
}

export function AuthForm({ children, onSubmit, submitText, loading = false }: AuthFormProps) {
  return (
    <form className="flex flex-col gap-4" onSubmit={onSubmit}>
      {children}
      <button
        type="submit"
        disabled={loading}
        className="bg-purple-600 text-white font-bold py-3 rounded-full shadow-lg hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed w-full"
      >
        {loading ? "Loading..." : submitText}
      </button>
    </form>
  );
}